const TERMINAL_BLOCK_TYPES = ['term_gray', 'term_gray_numbered', 'term_blue', 'term_pe'];

    // Visual in this file was generated with Microsoft Copilot.
    const PNEUMATIC_TYPES = ['pneu_compressor','pneu_valve_mono','pneu_valve_bi','pneu_cylinder','pneu_manifold','pneu_filter_regulator','pneu_vacuum_ejector','pneu_suction_cup'];
    const PNEU_PORTS = {
      pneu_compressor:['P'],
      pneu_filter_regulator:['IN','OUT'],
      pneu_valve_mono:['1','2','4','3','5'],
      pneu_valve_bi:['1','2','4','3','5'],
      pneu_cylinder:['A','B'],
      pneu_vacuum_ejector:['1','2'],
      pneu_suction_cup:['V'],
      pneu_manifold:['P1','P2','P3','P4','P5','P6','P7','P8']
    };

const SENSOR_TYPES={sensor_inductive:['Indukční snímač','#2563eb','IND'],sensor_capacitive:['Kapacitní snímač','#0d9488','CAP'],sensor_optical:['Optický snímač','#7c3aed','OPT'],sensor_magnetic:['Magnetický snímač','#ea580c','MAG']};
    const COMPONENT_DEFS = {
      plc_compact:{placement:'din',defaultTag:'-PLC1',title:'Kompaktní PLC 8DI / 2AI / 8DQ / 2AQ',sub:'Výukový model, digitální a analogové I/O',defaultProps:{},terminals:[{id:'PE',label:'PE',pos:'top'},{id:'L+',label:'24V',pos:'top'},{id:'M',label:'0V',pos:'top'},{id:'I0.0',label:'I0.0',pos:'top'},{id:'I0.1',label:'I0.1',pos:'top'},{id:'I0.2',label:'I0.2',pos:'top'},{id:'I0.3',label:'I0.3',pos:'top'},{id:'I0.4',label:'I0.4',pos:'top'},{id:'I0.5',label:'I0.5',pos:'top'},{id:'I0.6',label:'I0.6',pos:'top'},{id:'I0.7',label:'I0.7',pos:'top'},{id:'AI0',label:'AI0',pos:'top'},{id:'AI1',label:'AI1',pos:'top'},{id:'Q0.0',label:'Q0.0',pos:'bottom'},{id:'Q0.1',label:'Q0.1',pos:'bottom'},{id:'Q0.2',label:'Q0.2',pos:'bottom'},{id:'Q0.3',label:'Q0.3',pos:'bottom'},{id:'Q0.4',label:'Q0.4',pos:'bottom'},{id:'Q0.5',label:'Q0.5',pos:'bottom'},{id:'Q0.6',label:'Q0.6',pos:'bottom'},{id:'Q0.7',label:'Q0.7',pos:'bottom'},{id:'AQ0',label:'AQ0',pos:'bottom'},{id:'AQ1',label:'AQ1',pos:'bottom'}]},

      text_sticker:{placement:'external',defaultTag:'LABEL',title:'Textová nálepka',sub:'Upravitelný nápis',defaultProps:{surface:'free',size:150,text:'LABEL'},terminals:[]},
      school_sticker:{placement:'external',defaultTag:'LOGO',title:'Nálepka školy',sub:'SPŠ a VOŠ Příbram',defaultProps:{surface:'free',size:110},terminals:[]},
      festo_psu24:{placement:'external',defaultTag:'-G24',title:'FESTO Didactic zdroj 24 V',sub:'230 V AC / 24 V DC, 4x + a 4x 0 V',defaultProps:{powerOn:false,dcOk:false},terminals:[{id:'L',label:'230 V L',pos:'bottom'},{id:'N',label:'230 V N',pos:'bottom'},{id:'PE',label:'PE',pos:'bottom'},...Array.from({length:4},(_,i)=>({id:`PLUS${i+1}`,label:'+24 V',pos:'top'})),...Array.from({length:4},(_,i)=>({id:`MINUS${i+1}`,label:'0 V',pos:'bottom'}))]},
      festo_edutrainer_plc:{placement:'external',defaultTag:'-PLC2',title:'FESTO EduTrainer Compact S7-1215C',sub:'8096455 / 8096457, 16 DI, 8 DQ, 2 AI, 2 AQ',defaultProps:{},terminals:[
        ...['P24_L','P24_R','P0_L','P0_R'].map(id=>({id,label:id.startsWith('P24')?'+24 V':'0 V',pos:'top'})),
        ...Array.from({length:16},(_,i)=>({id:`I${Math.floor(i/8)}.${i%8}`,label:`DI ${i}`,pos:'top'})),
        ...Array.from({length:8},(_,i)=>({id:`P24_${i+1}`,label:'+24 V',pos:'top'})),
        ...Array.from({length:8},(_,i)=>({id:`P0_${i+1}`,label:'0 V',pos:'top'})),
        ...Array.from({length:8},(_,i)=>({id:`Q0.${i}`,label:`DQ ${i}`,pos:'top'})),
        ...Array.from({length:2},(_,i)=>({id:`AI${i}`,label:`AI ${i}`,pos:'top'})),
        ...Array.from({length:2},(_,i)=>({id:`P0_AI${i}`,label:'0 V',pos:'top'})),
        ...Array.from({length:2},(_,i)=>({id:`AQ${i}`,label:`AQ ${i}`,pos:'top'})),
        ...Array.from({length:2},(_,i)=>({id:`P0_AQ${i}`,label:'0 V',pos:'top'}))]},
      festo_timer_block:{placement:'external',defaultTag:'-KT1',title:'FESTO Didactic – časová relé TON / TOF',sub:'2 časová relé, každé 2 NO + 2 NC',defaultProps:{delayOn:2,delayOff:2},terminals:[...Array.from({length:2},(_,r)=>{const k=`T${r+1}`;return [{id:`${k}_A1`,label:'A1',pos:'top'},{id:`${k}_A2`,label:'A2',pos:'top'},...['NO1_13','NO1_14','NO2_23','NO2_24','NC1_31','NC1_32','NC2_41','NC2_42'].map(n=>({id:`${k}_${n}`,label:n.split('_')[1],pos:'top'}))]}).flat(),...Array.from({length:6},(_,i)=>[{id:`P24_${i+1}`,label:'+24 V',pos:'top'},{id:`P0_${i+1}`,label:'0 V',pos:'top'}]).flat()]},
      festo_relay_block:{placement:'external',defaultTag:'-KF1',title:'FESTO Didactic – blok 3 relé × 4 kontakty',sub:'EduTrainer, 24 V DC',defaultProps:{},terminals:[...Array.from({length:3},(_,r)=>[{id:`R${r+1}_A1`,label:'A1',pos:'top'},{id:`R${r+1}_A2`,label:'A2',pos:'top'},...Array.from({length:4},(_,i)=>[{id:`R${r+1}_${11+10*i}`,label:'COM',pos:'top'},{id:`R${r+1}_${12+10*i}`,label:'NC',pos:'top'},{id:`R${r+1}_${14+10*i}`,label:'NO',pos:'top'}]).flat()]).flat()]},
      festo_button_block:{placement:'external',defaultTag:'-SF1',title:'FESTO Didactic – 4 podsvětlená tlačítka',sub:'4× NO/NC, kontrolky 24 V',defaultProps:{},terminals:Array.from({length:4},(_,i)=>[{id:`S${i+1}_13`,label:'13 NO',pos:'top'},{id:`S${i+1}_14`,label:'14 NO',pos:'top'},{id:`S${i+1}_21`,label:'21 NC',pos:'top'},{id:`S${i+1}_22`,label:'22 NC',pos:'top'},{id:`S${i+1}_L`,label:'LED+',pos:'top'},{id:`S${i+1}_0`,label:'LED-',pos:'top'}]).flat().concat(Array.from({length:6},(_,i)=>[{id:`P24_${i+1}`,label:'+24V',pos:'top'},{id:`P0_${i+1}`,label:'0V',pos:'top'}]).flat())},

      beacon3_horn:{placement:'external',defaultTag:'-H3',title:'Tříbarevný maják s houkačkou',sub:'24 V DC; GND, GN, YE, RD, Horn',defaultProps:{green:false,yellow:false,red:false,horn:false},terminals:[{id:'GND',label:'GND',pos:'bottom'},{id:'GN',label:'GN',pos:'bottom'},{id:'YE',label:'YE',pos:'bottom'},{id:'RD',label:'RD',pos:'bottom'},{id:'Horn',label:'Horn',pos:'bottom'}]},
      sensor_inductive:{placement:'external',defaultTag:'-B1',title:'Indukční snímač',sub:'3vodičový snímač 24 V DC, GND, OUT',defaultProps:{detected:false,powered:false,outputType:'PNP',distance:20},terminals:[{id:'V24',label:'24V',pos:'top'},{id:'GND',label:'GND',pos:'top'},{id:'OUT',label:'OUT',pos:'top'}]},
      sensor_capacitive:{placement:'external',defaultTag:'-B2',title:'Kapacitní snímač',sub:'3vodičový snímač 24 V DC, GND, OUT',defaultProps:{detected:false,powered:false,outputType:'PNP',distance:20},terminals:[{id:'V24',label:'24V',pos:'top'},{id:'GND',label:'GND',pos:'top'},{id:'OUT',label:'OUT',pos:'top'}]},
      sensor_optical:{placement:'external',defaultTag:'-B3',title:'Optický snímač',sub:'3vodičový snímač 24 V DC, GND, OUT',defaultProps:{detected:false,powered:false,outputType:'PNP',distance:20,mountedConveyorId:null,beltPosition:50},terminals:[{id:'V24',label:'24V',pos:'top'},{id:'GND',label:'GND',pos:'top'},{id:'OUT',label:'OUT',pos:'top'}]},
      sensor_magnetic:{placement:'external',defaultTag:'-B4',title:'Magnetický snímač',sub:'3vodičový snímač 24 V DC, GND, OUT',defaultProps:{detected:false,powered:false,outputType:'PNP',rangeStart:5,rangeEnd:15,mountedCylinderId:null},terminals:[{id:'V24',label:'24V',pos:'top'},{id:'GND',label:'GND',pos:'top'},{id:'OUT',label:'OUT',pos:'top'}]},

      pneu_filter_regulator:{placement:'external',defaultTag:'-FR1',title:'Filtr s manometrem a uzavíracím ventilem',sub:'Vstup IN, výstup OUT; kliknutím zavřít/otevřít vzduch',defaultProps:{open:true,pressure:0,setPressure:6},terminals:[]},
      pneu_compressor:{placement:'external',defaultTag:'-KOMP1',title:'Kompresor 230 V',sub:'Přívod L/N/PE, výstup stlačeného vzduchu P',defaultProps:{running:false},terminals:[{id:'L',label:'L',pos:'top'},{id:'N',label:'N',pos:'top'},{id:'PE',label:'PE',pos:'top'}]},
      pneu_valve_mono:{placement:'external',defaultTag:'-Y1',title:'Ventil 5/2 monostabilní',sub:'Cívka A1/A2, pružinový návrat; porty 1,2,4,3,5',defaultProps:{position:0},terminals:[{id:'A1',label:'A1 +24V',pos:'top'},{id:'A2',label:'A2 0V',pos:'top'}]},
      pneu_valve_bi:{placement:'external',defaultTag:'-Y2',title:'Ventil 5/2 bistabilní',sub:'Dvě cívky A1/A2 a B1/B2; porty 1,2,4,3,5',defaultProps:{position:0},terminals:[{id:'A1',label:'A1 +24V',pos:'top'},{id:'A2',label:'A2 0V',pos:'top'},{id:'B1',label:'B1 +24V',pos:'top'},{id:'B2',label:'B2 0V',pos:'top'}]},
      pneu_manifold:{placement:'external',defaultTag:'-XPA1',title:'Pneumatický rozdělovač 8 portů',sub:'Osm vzájemně propojených rychlospojek',defaultProps:{},terminals:[]},
      pneu_suction_cup:{placement:'external',defaultTag:'-S1',title:'Pneumatická přísavka',sub:'Vakuová přípojka V, zdvih mezi dvěma polohami',defaultProps:{raised:false,carrying:false},terminals:[]},
      pneu_vacuum_ejector:{placement:'external',defaultTag:'-V1',title:'Vakuový generátor (Venturi)',sub:'1 (P) tlakový vzduch, 2 (V) vakuum',defaultProps:{vacuum:0},terminals:[]},
      pneu_cylinder:{placement:'external',defaultTag:'-A1',title:'Dvojčinný pneumatický válec',sub:'Pneumatické porty A a B',defaultProps:{extended:false,stroke:100,throttleExtend:70,throttleRetract:70,travel:0},terminals:[]},

      socket230_external: {
        placement:'external',defaultTag:'-X230',title:'Zásuvka 230 V',
        sub:'Jednofázová zásuvka 230 V AC, L / N / PE',defaultProps:{powerOn:true},
        terminals:[{id:'L',label:'L',pos:'top'},{id:'N',label:'N',pos:'top'},
                   {id:'PE',label:'PE',pos:'top'}]
      },
      socket400_external: {
        placement:'external',defaultTag:'-X400',title:'Třífázová zásuvka 400 V (5P)',
        sub:'Pětikolíková průmyslová zásuvka, L1 / L2 / L3 / N / PE',defaultProps:{powerOn:true},
        terminals:[{id:'L1',label:'L1',pos:'top'},{id:'L2',label:'L2',pos:'top'},
                   {id:'L3',label:'L3',pos:'top'},{id:'N',label:'N',pos:'top'},
                   {id:'PE',label:'PE',pos:'top'}]
      },
      conveyor_dc: {
        placement:'external', defaultTag:'-M3', title:'Pásový dopravník 24 V DC',
        sub:'Malý pásový dopravník s DC pohonem',
        defaultProps:{running:false},
        terminals:[{id:'PLUS',label:'+24 V DC',pos:'top'},
                   {id:'MINUS',label:'0 V DC',pos:'top'}]
      },
      motor_dc: {
        placement:'external', defaultTag:'-M2', title:'DC motor 24 V',
        sub:'Stejnosměrný motor • 24 V DC • svorky + / −',
        defaultProps:{running:false},
        terminals:[{id:'PLUS',label:'+ 24 V DC',pos:'top'},
                   {id:'MINUS',label:'− 0 V DC',pos:'top'}]
      },
      supply230: {
        placement: 'din',
        defaultTag: 'NÁP230',
        title: 'Přívod napětí 230 V AC',
        sub: '1N~ 230 V / 50 Hz • Svorky L, N, PE',
        defaultProps: { powerOn: true },
        terminals: [
          { id: 'L', label: 'L (230V AC)', pos: 'bottom' },
          { id: 'N', label: 'N (Střední)', pos: 'bottom' },
          { id: 'PE', label: 'PE (Ochranný)', pos: 'bottom' }
        ]
      },
      supply400: {
        placement: 'din',
        defaultTag: 'NÁP400',
        title: 'Přívod napětí 400 V AC',
        sub: '3N~ 400 V / 50 Hz • Svorky L1, L2, L3, N, PE',
        defaultProps: { powerOn: true },
        terminals: [
          { id: 'L1', label: 'L1 (Fáze 1)', pos: 'bottom' },
          { id: 'L2', label: 'L2 (Fáze 2)', pos: 'bottom' },
          { id: 'L3', label: 'L3 (Fáze 3)', pos: 'bottom' },
          { id: 'N', label: 'N (Střední)', pos: 'bottom' },
          { id: 'PE', label: 'PE (Ochranný)', pos: 'bottom' }
        ]
      },
      mcb1p: {
        placement: 'din',
        defaultTag: 'F1',
        title: 'Jistič 1P (MCB C16)',
        sub: '1 modul (18 mm) • 230 V AC • Svorky 1 / 2',
        defaultProps: { closed: true, tripped: false, ratedCurrent: 16, characteristic: 'C' },
        terminals: [
          { id: '1', label: '1 (Vstup)', pos: 'top' },
          { id: '2', label: '2 (Výstup)', pos: 'bottom' }
        ]
      },
      mcb3p: {
        placement: 'din',
        defaultTag: 'F2',
        title: 'Jistič 3P (MCB C16)',
        sub: '3 moduly (54 mm) • 400 V AC • Svorky 1,3,5 / 2,4,6',
        defaultProps: { closed: true, tripped: false, ratedCurrent: 16, characteristic: 'C' },
        terminals: [
          { id: '1', label: '1 (L1 vstup)', pos: 'top' },
          { id: '3', label: '3 (L2 vstup)', pos: 'top' },
          { id: '5', label: '5 (L3 vstup)', pos: 'top' },
          { id: '2', label: '2 (L1 výstup)', pos: 'bottom' },
          { id: '4', label: '4 (L2 výstup)', pos: 'bottom' },
          { id: '6', label: '6 (L3 výstup)', pos: 'bottom' }
        ]
      },
      rcd4p: {
        placement: 'din',
        defaultTag: 'QF1',
        title: 'Proudový chránič 4P (RCD 30 mA)',
        sub: '4 moduly (72 mm) • Tlačítko T + rozdílový proud',
        defaultProps: { closed: true, tripped: false, tripReason: '', ratedCurrent: 25, characteristic: 'A' },
        terminals: [
          { id: '1', label: '1 (L1 vstup)', pos: 'top' },
          { id: '3', label: '3 (L2 vstup)', pos: 'top' },
          { id: '5', label: '5 (L3 vstup)', pos: 'top' },
          { id: 'N_in', label: 'N vstup', pos: 'top' },
          { id: '2', label: '2 (L1 výstup)', pos: 'bottom' },
          { id: '4', label: '4 (L2 výstup)', pos: 'bottom' },
          { id: '6', label: '6 (L3 výstup)', pos: 'bottom' },
          { id: 'N_out', label: 'N výstup', pos: 'bottom' }
        ]
      },
      psu24: {
        placement: 'din',
        defaultTag: 'G1',
        title: 'Spínaný zdroj 24 V DC',
        sub: 'Štíhlý DIN modul • 100–240 V AC → 24 V DC',
        defaultProps: { dcOk: false, overload: false },
        terminals: [
          { id: 'L', label: 'L (Vstup 230V)', pos: 'top' },
          { id: 'N', label: 'N (Vstup 230V)', pos: 'top' },
          { id: 'PE', label: 'PE (Ochrana)', pos: 'top' },
          { id: 'PLUS1', label: '+24V DC (1)', pos: 'bottom' },
          { id: 'PLUS2', label: '+24V DC (2)', pos: 'bottom' },
          { id: 'MINUS1', label: '0V / − (1)', pos: 'bottom' },
          { id: 'MINUS2', label: '0V / − (2)', pos: 'bottom' }
        ]
      },
      term_gray: {
        placement: 'din',
        defaultTag: 'L',
        title: 'Šedá průchozí svorka (L)',
        sub: 'Řadová svorka na DIN lištu • Svorky T / B',
        isTerminalBlock: true,
        defaultProps: {},
        terminals: [
          { id: 'T', label: 'Horní svorka', pos: 'top' },
          { id: 'B', label: 'Dolní svorka', pos: 'bottom' }
        ]
      },
      term_gray_numbered: {
        placement: 'din',
        defaultTag: '1',
        title: 'Šedá číslovaná svorka',
        sub: 'Řadová svorka na DIN lištu • Svorky T / B',
        isTerminalBlock: true,
        defaultProps: {},
        terminals: [
          { id: 'T', label: 'Horní svorka', pos: 'top' },
          { id: 'B', label: 'Dolní svorka', pos: 'bottom' }
        ]
      },
      term_blue: {
        placement: 'din',
        defaultTag: 'N',
        title: 'Modrá nulová svorka (N)',
        sub: 'Řadová svorka N na DIN lištu • Svorky T / B',
        isTerminalBlock: true,
        defaultProps: {},
        terminals: [
          { id: 'T', label: 'Horní svorka N', pos: 'top' },
          { id: 'B', label: 'Dolní svorka N', pos: 'bottom' }
        ]
      },
      term_pe: {
        placement: 'din',
        defaultTag: 'PE',
        title: 'Žlutozelená ochranná svorka (PE)',
        sub: 'Ochranná svorka na DIN lištu • Svorky T / B',
        isTerminalBlock: true,
        defaultProps: {},
        terminals: [
          { id: 'T', label: 'Horní svorka PE', pos: 'top' },
          { id: 'B', label: 'Dolní svorka PE', pos: 'bottom' }
        ]
      },
      term_spacer: {
        placement: 'din',
        defaultTag: 'X1',
        title: 'Distanční svorka / Označení svorkovnice',
        sub: 'Izolační přepážka se štítkem svorkovnice (X1, X2...)',
        isSpacer: true,
        defaultProps: {},
        terminals: []
      },
      button_panel: {
        placement: 'door',
        defaultTag: 'S1',
        title: 'Panelové tlačítko (Ø 22 mm)',
        sub: 'Kontakty 13–14 (NO) a 21–22 (NC) • Mžikové / aretované',
        defaultProps: { color: 'green', latching: false, pressed: false },
        terminals: [
          { id: '13', label: '13 (NO vstup)', pos: 'top' },
          { id: '21', label: '21 (NC vstup)', pos: 'top' },
          { id: '14', label: '14 (NO výstup)', pos: 'bottom' },
          { id: '22', label: '22 (NC výstup)', pos: 'bottom' }
        ]
      },
      isolator3_panel: {
        placement:'door', defaultTag:'-Q1', title:'Hlavní vypínač 3P',
        sub:'Třípólový otočný odpínač • 1–2, 3–4, 5–6 • 100 A / 400 V (ilustrativní)',
        defaultProps:{closed:false},
        terminals:[
          {id:'1',label:'L1 vstup',pos:'top'}, {id:'3',label:'L2 vstup',pos:'top'},
          {id:'5',label:'L3 vstup',pos:'top'}, {id:'2',label:'L1 výstup',pos:'bottom'},
          {id:'4',label:'L2 výstup',pos:'bottom'}, {id:'6',label:'L3 výstup',pos:'bottom'}]
      },
      estop_panel: {
        placement: 'door', defaultTag: 'S0', title: 'Nouzové zastavení (Ø 22 mm)',
        sub: 'Aretované hřibové tlačítko • 2× NC (11–12, 21–22) + 1× NO (33–34)',
        defaultProps: { pressed: false },
        terminals: [
          { id:'11',label:'11 (NC vstup)',pos:'top' },
          { id:'21',label:'21 (NC vstup)',pos:'top' },
          { id:'33',label:'33 (NO vstup)',pos:'top' },
          { id:'12',label:'12 (NC výstup)',pos:'bottom' },
          { id:'22',label:'22 (NC výstup)',pos:'bottom' },
          { id:'34',label:'34 (NO výstup)',pos:'bottom' }
        ]
      },
      lamp_panel: {
        placement: 'door',
        defaultTag: 'H1',
        title: 'Panelová kontrolka (Ø 22 mm)',
        sub: 'Svorky X1 / X2 • Volba napětí 230 V AC nebo 24 V DC',
        defaultProps: { color: 'green', nominal: '24V DC', lit: false },
        terminals: [
          { id: 'X1', label: 'X1 (Napájení)', pos: 'top' },
          { id: 'X2', label: 'X2 (Nula / 0V)', pos: 'bottom' }
        ]
      }
    };

    const RELAY_DEFS = {
      relay1:{title:'Jednokanálové relé',tag:'K1',poles:1},
      relay2:{title:'Dvoukanálové relé',tag:'K2',poles:2},
      relayTon:{title:'Časové relé TON',tag:'KT1',poles:1,timer:'TON'},
      relayTof:{title:'Časové relé TOF',tag:'KT2',poles:1,timer:'TOF'},
      relaySafety:{title:'Safety relé',tag:'KSR1',safety:true}
    };
    for(const [type,r] of Object.entries(RELAY_DEFS)) {
      const terminals=[{id:'A1',label:'A1',pos:'top'},{id:'A2',label:'A2',pos:'bottom'}];
      if(r.safety) {
        for(const [a,b] of [['S11','S12'],['S21','S22'],['S31','S32'],['13','14'],['23','24'],['41','42']]) {
          terminals.push({id:a,label:a,pos:'top'},{id:b,label:b,pos:'bottom'});
        }
      } else for(let i=0;i<r.poles;i++) {
        const n=11+10*i;
        terminals.push({id:String(n),label:String(n)+' COM',pos:'top'},
          {id:String(n+1),label:String(n+1)+' NC',pos:'bottom'},
          {id:String(n+3),label:String(n+3)+' NO',pos:'bottom'});
      }
      COMPONENT_DEFS[type]={placement:'din',defaultTag:r.tag,title:r.title,
        sub:r.timer?'Zpoždění '+r.timer:'Cívka A1/A2, přepínací kontakty',
        defaultProps:{active:false,energized:false,delay:3},terminals};
    }
    const LIBRARY_CATEGORIES = [
      {id:'plc',name:'PLC',dotColor:'#14b8a6',expanded:true,items:[{type:'plc_compact',name:'Tělo PLC 8DI / 2AI / 8DQ / 2AQ',desc:'Napájení a připojovací porty',badge:'PLC'}]},
      {id:'festo',name:'FESTO Didactic',dotColor:'#2563eb',expanded:true,items:[{type:'festo_psu24',name:'Zdroj 24 V',desc:'FESTO Didactic, 230 V AC / 24 V DC',badge:'24 V'},{type:'festo_edutrainer_plc',name:'EduTrainer Compact S7-1215C',desc:'8096455 / 8096457, PLC s konektory 4 mm',badge:'PLC'},{type:'festo_timer_block',name:'Blok časových relé',desc:'TON a TOF, 2 NO + 2 NC',badge:'TON/TOF'},{type:'festo_relay_block',name:'Reléový blok 3 × 4',desc:'3 relé, každé 4 kontakty',badge:'3×4'},{type:'festo_button_block',name:'Blok 4 tlačítek',desc:'NO, NC a podsvícení',badge:'4×'}]},
      {id:'misc',name:'Různé',dotColor:'#f59e0b',expanded:true,items:[{type:'cabinet_component',name:'Rozvaděč',desc:'Vložit nebo obnovit rozvaděč',badge:'RZV'}, {type:'text_sticker',name:'Textová nálepka',desc:'Vlastní nápis, volné umístění',badge:'TXT'},{type:'school_sticker',name:'Nálepka školy',desc:'Volně nebo na dveře',badge:'LOGO'},{type:'beacon3_horn',name:'Tříbarevný maják s houkačkou',desc:'24 V DC • GND, GN, YE, RD, Horn',badge:'RGB'}]},
      {id:'sensors',name:'Snímače',dotColor:'#38bdf8',expanded:true,items:[
        {type:'sensor_inductive',name:'Indukční čidlo',desc:'24V / GND / OUT',badge:'IND'},
        {type:'sensor_capacitive',name:'Kapacitní čidlo',desc:'24V / GND / OUT',badge:'CAP'},
        {type:'sensor_optical',name:'Optické čidlo',desc:'24V / GND / OUT',badge:'OPT'},
        {type:'sensor_magnetic',name:'Magnetické čidlo',desc:'24V / GND / OUT',badge:'MAG'}]},
      {id:'pneumatics',name:'Pneumatika',dotColor:'#38bdf8',expanded:true,items:[
        {type:'pneu_filter_regulator',name:'Filtr, manometr a uzavírací ventil',desc:'IN / OUT, klikací uzávěr a tlak v bar',badge:'FR'},
        {type:'pneu_compressor',name:'Kompresor 230 V',desc:'230 V AC, výstup vzduchu',badge:'AIR'},
        {type:'pneu_valve_mono',name:'Ventil 5/2 monostabilní',desc:'Cívka 24 V, pružinový návrat',badge:'5/2'},
        {type:'pneu_manifold',name:'Pneumatický rozdělovač 8×',desc:'8 společných pneumatických portů',badge:'8P'},
        {type:'pneu_suction_cup',name:'Pneumatická přísavka',desc:'Vertikální pohyb a uchopení krabice',badge:'VAC'},
        {type:'pneu_vacuum_ejector',name:'Vakuový generátor',desc:'Venturiho ejektor 1 (P) / 2 (V)',badge:'VAC'},
        {type:'pneu_cylinder',name:'Dvojčinný válec',desc:'Dva pneumatické porty A/B',badge:'CYL'}]},
      {id:'actuators',name:'Aktuátory',dotColor:'#f97316',expanded:true,
       items:[{type:'motor_dc',name:'DC motor',desc:'24 V DC • animované otáčení',badge:'M'},
        {type:'conveyor_dc',name:'Pásový dopravník',desc:'24 V DC • pohyblivý pás',badge:'CONV'}]},
      {
        id: 'supply',
        name: 'Přívody a zdroje',
        dotColor: '#22c55e',
        expanded: true,
        items: [
          {type:'socket230_external',name:'Zásuvka 230 V',desc:'Mimo rozvaděč • L, N, PE',badge:'230V'},
          {type:'socket400_external',name:'Třífázová zásuvka 5P',desc:'Mimo rozvaděč • L1, L2, L3, N, PE',badge:'400V'},
          { type: 'supply230', name: 'Přívod napětí 230 V AC', desc: '1N~ 230 V / 50 Hz (L, N, PE)', badge: '230V' },
          { type: 'supply400', name: 'Přívod napětí 400 V AC', desc: '3N~ 400 V / 50 Hz (L1, L2, L3, N, PE)', badge: '400V' },
          { type: 'psu24', name: 'Spínaný zdroj 24 V DC', desc: 'Štíhlý DIN zdroj, LED DC OK, trimr', badge: '24V=' }
        ]
      },
      {
        id: 'terminals',
        name: 'Svorky (Terminals)',
        dotColor: '#eab308',
        expanded: true,
        items: [
          { type: 'term_gray', name: 'Šedá průchozí svorka (L)', desc: 'Řadová svorka na DIN (bez mezer)', badge: 'L' },
          { type: 'term_gray_numbered', name: 'Šedá číslovaná svorka', desc: 'Automatické číslování 1, 2, 3…', badge: '1' },
          { type: 'term_blue', name: 'Modrá nulová svorka (N)', desc: 'Řadová svorka N na DIN (bez mezer)', badge: 'N' },
          { type: 'term_pe', name: 'Žlutozelená svorka (PE)', desc: 'Ochranná svorka na DIN (bez mezer)', badge: 'PE' },
          { type: 'term_spacer', name: 'Distanční svorka / Štítek X1', desc: 'Oddělovač a popis svorkovnice (X1, X2...)', badge: 'X1' },
          { type: 'activate_comb_tool', name: 'Propojovací hřebínek (Jumper)', desc: 'Propojí více sousedních svorek najednou', badge: '∏∏' }
        ]
      },
      {id:'din_accessories',name:'DIN lišty',dotColor:'#64748b',expanded:true,items:[
        {type:'din_rail_add',name:'Přidat DIN lištu',desc:'Další montážní lišta do skříně',badge:'+DIN'}]},
      {
        id: 'protection',
        name: 'Jištění a ochrana',
        dotColor: '#ef4444',
        expanded: true,
        items: [
          { type: 'mcb1p', name: 'Jistič 1P (MCB C16)', desc: '1 modul (18 mm), 230 V AC, svorky 1–2', badge: '1P' },
          { type: 'mcb3p', name: 'Jistič 3P (MCB C16)', desc: '3 moduly (54 mm), 400 V AC, svorky 1..6', badge: '3P' },
          { type: 'rcd4p', name: 'Proudový chránič 4P (30 mA)', desc: '4 moduly (72 mm), tlačítko T, rozdílový proud', badge: 'RCD' }
        ]
      },
      {id:'relays',name:'Relé',dotColor:'#eab308',expanded:true,items:[
        {type:'relay1',name:'Jednokanálové relé',desc:'1 přepínací kontakt',badge:'1CO'},
        {type:'relay2',name:'Dvoukanálové relé',desc:'2 přepínací kontakty',badge:'2CO'},
        {type:'relayTon',name:'Časové relé TON',desc:'Zpožděný příběh',badge:'TON'},
        {type:'relayTof',name:'Časové relé TOF',desc:'Zpožděný odpad',badge:'TOF'},
        {type:'relaySafety',name:'Safety relé',desc:'Výukový model',badge:'SAFE'}]},
      {
        id: 'pilot',
        name: 'Ovládací prvky do dveří',
        dotColor: '#a855f7',
        expanded: true,
        items: [
          { type:'isolator3_panel',name:'Hlavní vypínač 3P',desc:'Otočný 0/I • 3 spínací póly',badge:'3P' },
          { type:'estop_panel',name:'Nouzové zastavení',desc:'Aretované • 2× NC + 1× NO',badge:'E-STOP' },
          { type: 'button_panel', name: 'Tlačítko do panelu', desc: 'NO (13–14) + NC (21–22), mžikové / aretované', badge: 'BTN' },
          { type: 'lamp_panel', name: 'Kontrolka do panelu', desc: 'Svorky X1–X2, 230 V AC nebo 24 V DC', badge: 'LED' }
        ]
      }
    ];

    // =========================================================================
    // STAV APLIKACE A HISTORIE UNDO / REDO
    // =========================================================================
