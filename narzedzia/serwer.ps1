# Maly serwer plikow gry. Tylko odczyt, tylko folder "gra". Nie wymaga instalacji ani uprawnien administratora.
param([switch]$Telefon,[switch]$BezPrzegladarki,[int]$Port=8123)
$ErrorActionPreference='Stop'
[Console]::OutputEncoding=[Text.Encoding]::UTF8
$katalog=(Resolve-Path (Join-Path $PSScriptRoot '..\gra')).Path
Add-Type -TypeDefinition @'
using System;using System.IO;using System.Net;using System.Net.Sockets;using System.Text;using System.Threading;using System.Collections.Generic;
public static class SerwerGry{
  static string root;static readonly Dictionary<string,string> T=new Dictionary<string,string>{{".html","text/html; charset=utf-8"},{".js","text/javascript; charset=utf-8"},{".css","text/css; charset=utf-8"},{".svg","image/svg+xml"},{".webp","image/webp"},{".glb","model/gltf-binary"},{".md","text/plain; charset=utf-8"},{".txt","text/plain; charset=utf-8"}};
  public static int Start(string dir,int port,bool lan){root=Path.GetFullPath(dir).TrimEnd('\\')+"\\";for(int p=port;p<port+20;p++){try{var l=new TcpListener(lan?IPAddress.Any:IPAddress.Loopback,p);l.ExclusiveAddressUse=true;l.Start(64);var t=new Thread(()=>{while(true){TcpClient c;try{c=l.AcceptTcpClient();}catch{return;}ThreadPool.QueueUserWorkItem(_=>Serve(c));}});t.IsBackground=true;t.Start();return p;}catch(SocketException){}}return 0;}
  static void Serve(TcpClient c){try{using(c){c.ReceiveTimeout=15000;c.SendTimeout=60000;c.NoDelay=true;var s=c.GetStream();
    while(true){var sb=new StringBuilder();int b;while((b=s.ReadByte())>=0){sb.Append((char)b);if(sb.Length>16384)return;if(b=='\n'&&sb.ToString().EndsWith("\r\n\r\n"))break;}if(b<0)return;
      var w=sb.ToString().Split('\n')[0].Trim().Split(' ');if(w.Length<2)return;bool head=w[0]=="HEAD";if(w[0]!="GET"&&!head){Send(s,"405 Method Not Allowed","text/plain",new byte[0],false);return;}
      string u=Uri.UnescapeDataString(w[1].Split('?')[0]).Replace('/','\\').TrimStart('\\');if(u=="")u="index.html";string f=null;try{f=Path.GetFullPath(root+u);}catch{}
      string ct;if(f==null||!f.StartsWith(root,StringComparison.OrdinalIgnoreCase)||!File.Exists(f)||!T.TryGetValue(Path.GetExtension(f).ToLowerInvariant(),out ct)){Send(s,"404 Not Found","text/plain",Encoding.UTF8.GetBytes("Brak pliku"),head);continue;}
      Send(s,"200 OK",ct,File.ReadAllBytes(f),head);}}}catch{}}
  static void Send(NetworkStream s,string st,string ct,byte[] d,bool head){var h=Encoding.ASCII.GetBytes("HTTP/1.1 "+st+"\r\nContent-Type: "+ct+"\r\nContent-Length: "+d.Length+"\r\nCache-Control: no-cache\r\nX-Content-Type-Options: nosniff\r\nConnection: keep-alive\r\n\r\n");s.Write(h,0,h.Length);if(!head)s.Write(d,0,d.Length);s.Flush();}
}
'@
$p=[SerwerGry]::Start($katalog,$Port,[bool]$Telefon)
if($p -eq 0){Write-Host 'Nie udało się uruchomić gry: wszystkie porty są zajęte.';exit 1}
Write-Host ''
Write-Host '  PĘTLA MISTRZÓW'
Write-Host ''
Write-Host "  Gra działa pod adresem:  http://localhost:$p"
if($Telefon){
  $ip=[Net.Dns]::GetHostAddresses([Net.Dns]::GetHostName())|Where-Object{$_.AddressFamily -eq 'InterNetwork' -and "$_" -match '^(192\.168|10\.|172\.(1[6-9]|2\d|3[01]))'}
  Write-Host ''
  Write-Host '  Na telefonie (ta sama sieć Wi-Fi) wpisz w przeglądarce jeden z adresów:'
  foreach($a in $ip){Write-Host "     http://${a}:$p"}
  Write-Host '  Jeśli Windows zapyta o zaporę, zaznacz sieć prywatną i kliknij Zezwól.'
}
Write-Host ''
Write-Host '  Nie zamykaj tego okna podczas gry. Żeby zakończyć, po prostu je zamknij.'
if(-not $BezPrzegladarki -and -not $env:PETLA_TEST){Start-Process "http://localhost:$p"}
while($true){Start-Sleep -Seconds 3600}
