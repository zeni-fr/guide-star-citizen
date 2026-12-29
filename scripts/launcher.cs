using System;
using System.Diagnostics;
using System.IO;

namespace GuideStarCitizenLauncher
{
    class Program
    {
        static int Main(string[] args)
        {
            Console.Title = "Compagnon Star Citizen — Serveur Local";

            string baseDir = AppDomain.CurrentDomain.BaseDirectory;
            string scriptPath = Path.Combine(baseDir, "scripts", "serve-local.mjs");

            if (!File.Exists(scriptPath))
            {
                Console.Error.WriteLine("[ERREUR] Script introuvable : " + scriptPath);
                Console.Error.WriteLine("Assurez-vous que l'exécutable se trouve à la racine du dossier du guide.");
                WaitBeforeExit();
                return 1;
            }

            try
            {
                var psi = new ProcessStartInfo
                {
                    FileName = "node",
                    Arguments = "\"" + scriptPath + "\"",
                    WorkingDirectory = baseDir,
                    UseShellExecute = false
                };

                using (var proc = Process.Start(psi))
                {
                    if (proc == null)
                    {
                        Console.Error.WriteLine("[ERREUR] Impossible de démarrer Node.js.");
                        WaitBeforeExit();
                        return 1;
                    }

                    proc.WaitForExit();
                    if (proc.ExitCode != 0)
                    {
                        Console.Error.WriteLine("\nLe serveur s'est arrêté avec le code : " + proc.ExitCode);
                        WaitBeforeExit();
                    }
                    return proc.ExitCode;
                }
            }
            catch (Exception ex)
            {
                Console.Error.WriteLine("[ERREUR] Impossible d'exécuter Node.js : " + ex.Message);
                Console.Error.WriteLine("Vérifiez que Node.js est bien installé et présent dans le PATH.");
                WaitBeforeExit();
                return 1;
            }
        }

        static void WaitBeforeExit()
        {
            Console.WriteLine("\nAppuyez sur une touche pour fermer...");
            try { Console.ReadKey(true); } catch { }
        }
    }
}
