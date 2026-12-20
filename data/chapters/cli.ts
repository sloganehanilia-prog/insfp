import type { ChapterContent } from '@/data/types';
import { all,command } from './helpers';
export const cli: ChapterContent = {
  lead:'Apprendre à reconnaître le mode affiché, puis à passer de la consultation à la configuration.',
  explanation:['Le symbole du prompt indique où vous êtes. En EXEC utilisateur (Router>), seules certaines commandes sont accessibles. En EXEC privilégié (Router#), vous pouvez faire davantage de vérifications et entrer en configuration.','Imaginez un atelier : vous commencez à l’accueil, puis vous ouvrez une salle de travail. La configuration globale modifie l’équipement dans son ensemble. Le sous-mode interface s’applique à un port précis.'],
  topology:{label:'Les trois premiers modes de la CLI',nodes:[{label:'EXEC utilisateur',note:'Router>'},{label:'EXEC privilégié',note:'Router#'},{label:'Configuration',note:'Router(config)#'}],caption:'enable ouvre le mode privilégié ; configure terminal ouvre le mode configuration globale.'},
  commands:[
    {id:'cli-enable',command:'enable',mode:'>',device:['Switch','Routeur','Switch L3'],level:'débutant',syntax:'enable',description:'Passe en EXEC privilégié.',details:'Le prompt se termine alors par #. L’équipement peut demander un secret selon sa configuration.',example:'enable',output:'Router#',undo:'disable',tags:['IOS','CLI','EXEC']},
    {id:'cli-configure-terminal',command:'configure terminal',mode:'#',device:['Switch','Routeur','Switch L3'],level:'débutant',syntax:'configure terminal',description:'Entre en configuration globale.',details:'Les changements valides effectués dans ce mode ou ses sous-modes concernent la configuration active. Entrer dans le mode ne modifie pas la configuration à lui seul.',example:'configure terminal',output:'Router(config)#',undo:'end',tags:['IOS','CLI','configuration']},
    command('cli-disable','disable','#',all,'Revient en EXEC utilisateur.','Le prompt redevient >. Pour quitter la session, utilisez la commande appropriée au contexte.',{output:'Router>',undo:'enable'}),
    command('cli-exit','exit','(config-if)#',all,'Quitte le sous-mode en cours.','Depuis (config-if)#, revient en configuration globale. En mode EXEC, exit peut fermer la session.',{output:'Router(config)#'}),
    {id:'cli-end',command:'end',mode:'(config)#',device:['Switch','Routeur','Switch L3'],level:'débutant',syntax:'end',description:'Revient en EXEC privilégié.',details:'Depuis un sous-mode de configuration, end remonte directement au mode privilégié, contrairement à exit qui remonte d’un niveau.',example:'end',output:'Router#',tags:['IOS','CLI','navigation']}
  ],
  config:{intro:'Sur un routeur de TP neuf, tapez ces commandes une à une. L’exercice change seulement le mode de la CLI.',code:'enable\nconfigure terminal\nend'},
  verification:['Vérifiez l’ordre des invites : Router>, puis Router#, puis Router(config)#, puis à nouveau Router#.','Tapez ? dans chaque mode pour afficher l’aide contextuelle, sans ajouter de configuration.'],
  troubleshooting:['Si configure terminal n’est pas reconnu, regardez le prompt. Depuis >, commencez par enable.','Si le prompt affiche (config-if)#, exit revient à (config)# ; end revient directement à #.'],
  exam:['Tab complète une saisie non ambiguë, Ctrl+A va au début et Ctrl+E à la fin de la ligne. Ctrl+C interrompt la saisie ou une opération selon le contexte ; Ctrl+Z quitte la configuration. Ctrl+Maj+6 sert notamment à interrompre certains tests IOS, selon le terminal.',
 'Le prompt ne fait pas partie de la commande : on tape enable, pas Router> enable.','Revenir en EXEC privilégié n’enregistre pas la configuration de démarrage.'],
  references:[{name:'Cisco, Understanding Cisco IOS Software Basics',url:'https://www.cisco.com/c/en/us/td/docs/routers/access/vg410/software-configuration/vg410-software-config-guide/understanding-ios-software-basics.html'}],
};
