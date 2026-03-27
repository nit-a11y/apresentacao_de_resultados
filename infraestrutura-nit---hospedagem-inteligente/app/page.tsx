'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Server, 
  Globe, 
  Database, 
  Cpu, 
  Terminal as TerminalIcon, 
  ChevronRight, 
  ChevronLeft, 
  ChevronDown,
  LayoutDashboard, 
  ShieldCheck, 
  Zap, 
  TrendingUp,
  ArrowRight,
  Monitor,
  Code,
  Layers,
  Settings,
  Cloud,
  CheckCircle2,
  Check,
  Target,
  Users,
  AlertCircle,
  ExternalLink,
  Search
} from 'lucide-react';
import Image from 'next/image';

// --- Constants & Types ---
const NIT_RED = "#C00000";
const NIT_RED_DARK = "#8B0000";
const NIT_GRAY_LIGHT = "#F5F5F5";
const NIT_GRAY_MEDIUM = "#E0E0E0";
const NIT_TEXT = "#333333";

// --- Components ---

const NITLogo = ({ className = "" }: { className?: string }) => (
  <div className={`relative w-24 h-12 ${className}`}>
    <Image 
      src="https://raw.githubusercontent.com/nit-a11y/portal-compras-/refs/heads/main/nit%20(2).png"
      alt="NIT Logo"
      fill
      className="object-contain"
      referrerPolicy="no-referrer"
    />
  </div>
);

const Terminal = ({ children, title = "bash" }: { children: React.ReactNode, title?: string }) => (
  <div className="bg-[#1e1e1e] rounded-lg overflow-hidden shadow-2xl font-mono text-sm text-gray-300 border border-white/10">
    <div className="bg-[#323232] px-4 py-2 flex items-center gap-2 border-bottom border-white/5">
      <div className="flex gap-1.5">
        <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
        <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
        <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
      </div>
      <span className="text-xs opacity-50 ml-2">{title}</span>
    </div>
    <div className="p-4 space-y-1">
      {children}
    </div>
  </div>
);

const MockupWindow = ({ title, children, sidebar = null }: { title: string, children: React.ReactNode, sidebar?: React.ReactNode }) => (
  <div className="bg-white rounded-xl overflow-hidden shadow-2xl border border-gray-200 flex flex-col h-[400px]">
    <div className="bg-gray-100 px-4 py-2 flex items-center gap-4 border-b border-gray-200">
      <div className="flex gap-1.5">
        <div className="w-3 h-3 rounded-full bg-gray-300" />
        <div className="w-3 h-3 rounded-full bg-gray-300" />
        <div className="w-3 h-3 rounded-full bg-gray-300" />
      </div>
      <div className="bg-white px-3 py-0.5 rounded text-[10px] text-gray-400 border border-gray-200 flex-1 max-w-md">
        {title}
      </div>
    </div>
    <div className="flex flex-1 overflow-hidden">
      {sidebar && (
        <div className="w-48 bg-gray-50 border-r border-gray-200 p-4 hidden md:block">
          {sidebar}
        </div>
      )}
      <div className="flex-1 p-6 overflow-y-auto bg-white">
        {children}
      </div>
    </div>
  </div>
);

// --- Sections ---

const Hero = () => (
  <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-white relative overflow-hidden">
    {/* Animated Background Grid & Pulses */}
    <div className="absolute inset-0 pointer-events-none z-0">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:60px_60px]" />
      <motion.div 
        animate={{ 
          opacity: [0.1, 0.3, 0.1],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-500/5 via-transparent to-transparent" 
      />
      {/* Network Pulses */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, opacity: 0.5 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 4, repeat: Infinity, delay: i * 1.3, ease: "easeOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-red-500/20 rounded-full"
        />
      ))}
    </div>
    
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="z-10"
    >
      <div className="relative inline-block mb-8">
        <NITLogo className="mx-auto w-48 h-24 invert grayscale brightness-200" />
        <motion.div 
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -top-2 -right-2 w-3 h-3 bg-red-500 rounded-full shadow-[0_0_10px_#ef4444]"
        />
      </div>
      
      <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-gray-900 mb-6 uppercase leading-[0.9]">
        Planejamento de Infraestrutura.<br />
        <span className="text-[#C00000] relative">
          Reestruturação & Centralização.
          <motion.span 
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-2 left-0 h-2 bg-red-500/20 -z-10"
          />
        </span>
      </h1>
      
      <p className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto font-light leading-relaxed mb-12">
        Análise técnica, correção de defeitos e projeção do ecossistema digital do <span className="font-bold text-gray-900">NIT</span>.
        <span className="block text-sm uppercase tracking-[0.3em] font-bold text-gray-400 mt-4">Fase de Diagnóstico e Estruturação Técnica</span>
      </p>
      
      <div className="flex flex-wrap justify-center gap-6">
        <motion.button 
          whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(192, 0, 0, 0.3)" }}
          whileTap={{ scale: 0.95 }}
          className="group relative px-8 py-4 bg-[#C00000] text-white rounded-full font-black text-sm uppercase tracking-widest overflow-hidden transition-all"
        >
          <span className="relative z-10 flex items-center gap-2">
            📊 Ver Roadmap <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
          />
        </motion.button>
        
        <motion.button 
          whileHover={{ scale: 1.05, backgroundColor: "#f3f4f6" }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 bg-gray-100 text-gray-900 rounded-full font-black text-sm uppercase tracking-widest border border-gray-200 transition-all"
        >
          📄 Documentação Stack
        </motion.button>
      </div>
    </motion.div>

    {/* System Status Indicator */}
    <div className="absolute bottom-10 left-10 hidden md:flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
        <span>Fase de Planejamento</span>
      </div>
      <div className="w-1 h-1 bg-gray-300 rounded-full" />
      <span>Status: Reestruturação</span>
      <div className="w-1 h-1 bg-gray-300 rounded-full" />
      <span>VPS: Em Cotação</span>
    </div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5, duration: 1 }}
      className="absolute bottom-10 right-10 flex flex-col items-center gap-2 text-gray-400"
    >
      <span className="text-[10px] uppercase tracking-widest font-bold">Scroll</span>
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-4 h-4" />
      </motion.div>
    </motion.div>
  </div>
);

const MeetingSummary = () => {
  const events = [
    { 
      time: "Início", 
      title: "Alinhamento Estratégico", 
      desc: "Reunião com Marketing e Hostinger para mapear o cenário atual.",
      icon: <Users className="w-5 h-5" />,
      status: "done"
    },
    { 
      time: "Análise", 
      title: "Diagnóstico de Painel", 
      desc: "Visão detalhada do painel Hostinger e identificação de gargalos.",
      icon: <Search className="w-5 h-5" />,
      status: "done"
    },
    { 
      time: "Descobertas", 
      title: "Oportunidades Técnicas", 
      desc: "Capacitação do time e definição de boas práticas de hospedagem.",
      icon: <Zap className="w-5 h-5" />,
      status: "done"
    },
    { 
      time: "Decisão", 
      title: "Hospedagem Própria", 
      desc: "Sugestão de migração para VPS própria: controle total e redução de custos.",
      icon: <Target className="w-5 h-5" />,
      status: "active"
    }
  ];

  return (
    <div className="py-32 px-6 bg-gray-50 relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#C00000_1px,transparent_1px)] [background-size:20px_20px]" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <span className="text-[10px] uppercase tracking-[0.4em] font-black text-[#C00000] mb-4 block">Storytelling</span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tighter">
            Jornada de <span className="text-[#C00000]">Evolução</span>
          </h2>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2" />

          <div className="space-y-12">
            {events.map((event, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="flex-1 w-full md:text-right">
                  {i % 2 === 0 ? (
                    <div className="md:pr-12">
                      <span className="text-[10px] font-black text-[#C00000] uppercase tracking-widest">{event.time}</span>
                      <h3 className="text-xl font-bold text-gray-900 mt-1">{event.title}</h3>
                      <p className="text-sm text-gray-500 mt-2 leading-relaxed">{event.desc}</p>
                    </div>
                  ) : null}
                </div>

                <div className="relative z-10">
                  <motion.div 
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg border-4 border-gray-50 transition-colors ${
                      event.status === 'done' ? 'bg-[#C00000] text-white' : 'bg-white text-gray-400'
                    }`}
                  >
                    {event.icon}
                  </motion.div>
                  {event.status === 'done' && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center border-2 border-white">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>

                <div className="flex-1 w-full text-left">
                  {i % 2 !== 0 ? (
                    <div className="md:pl-12">
                      <span className="text-[10px] font-black text-[#C00000] uppercase tracking-widest">{event.time}</span>
                      <h3 className="text-xl font-bold text-gray-900 mt-1">{event.title}</h3>
                      <p className="text-sm text-gray-500 mt-2 leading-relaxed">{event.desc}</p>
                    </div>
                  ) : null}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-24 p-10 bg-white rounded-[40px] shadow-xl shadow-gray-200/50 border border-gray-100 text-center">
          <h4 className="text-xl font-black text-gray-900 uppercase mb-4">Estratégia de Transição</h4>
          <p className="text-gray-500 max-w-2xl mx-auto mb-8">
            Optamos por uma abordagem cautelosa: <span className="text-[#C00000] font-bold">Analisar o legado</span>, melhorar o código existente e corrigir defeitos antes da migração. O foco atual é a pesquisa de conhecimento e custos para garantir uma execução sem falhas.
          </p>
          <div className="flex justify-center gap-8">
            <div className="text-center">
              <div className="text-2xl font-black text-gray-900">Pesquisa</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase">Preços e Viabilidade</div>
            </div>
            <div className="w-px h-10 bg-gray-100" />
            <div className="text-center">
              <div className="text-2xl font-black text-gray-900">Stack</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase">Documentação Iniciada</div>
            </div>
            <div className="w-px h-10 bg-gray-100" />
            <div className="text-center">
              <div className="text-2xl font-black text-gray-900">Sistemas</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase">Reestruturação em Curso</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Deliveries = () => {
  const deliveries = [
    {
      title: "Infraestrutura NITHUB",
      desc: "Estruturação completa da infraestrutura base para o ecossistema NITHUB, garantindo escalabilidade e isolamento de dados.",
      status: "Em Andamento",
      progress: 60,
      responsible: "NIT",
      updated: "27 Mar 2026",
      icon: <Layers className="w-6 h-6" />,
      color: "red",
      link: undefined
    },
    {
      title: "Migração do Drive",
      desc: "Transição estratégica de atendimento.nordeste para drive.nordeste utilizando Drives Compartilhados para maior segurança.",
      status: "Em Andamento",
      progress: 75,
      responsible: "NIT",
      updated: "27 Mar 2026",
      icon: <Database className="w-6 h-6" />,
      color: "blue",
      link: undefined
    },
    {
      title: "Pesquisa de Clima",
      desc: "Estruturação e deploy da pesquisa de clima organizacional, hospedada de forma independente na Cloudflare.",
      status: "Concluído",
      progress: 100,
      responsible: "NIT",
      updated: "20 Mar 2026",
      icon: <CheckCircle2 className="w-6 h-6" />,
      color: "green",
      link: "https://pesquisa-clima.pages.dev/"
    }
  ];

  return (
    <div className="py-32 px-6 bg-white relative" id="entregas">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] font-black text-[#C00000] mb-4 block">Live Dashboard</span>
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter">
              Status das <span className="text-[#C00000]">Entregas</span>
            </h2>
          </div>
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Atualizado em tempo real</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {deliveries.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group p-8 bg-gray-50 rounded-[40px] border border-gray-100 flex flex-col transition-all hover:shadow-2xl hover:shadow-gray-200 hover:bg-white"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-colors ${
                item.color === 'red' ? 'bg-red-100 text-[#C00000] group-hover:bg-[#C00000] group-hover:text-white' :
                item.color === 'blue' ? 'bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white' :
                item.color === 'green' ? 'bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white' :
                'bg-orange-100 text-orange-600 group-hover:bg-orange-600 group-hover:text-white'
              }`}>
                {item.icon}
              </div>

              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-black text-gray-900 tracking-tight">{item.title}</h3>
                {item.status === 'Concluído' ? (
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                ) : (
                  <div className="w-2 h-2 bg-[#C00000] rounded-full animate-ping" />
                )}
              </div>

              <p className="text-sm text-gray-500 leading-relaxed mb-8">
                {item.desc}
              </p>

              <div className="space-y-6 mt-auto">
                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-2">
                    <span className="text-gray-400">Progresso</span>
                    <span className="text-gray-900">{item.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.progress}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className={`h-full rounded-full ${
                        item.color === 'red' ? 'bg-[#C00000]' :
                        item.color === 'blue' ? 'bg-blue-600' :
                        item.color === 'green' ? 'bg-green-500' :
                        'bg-orange-500'
                      }`}
                    />
                  </div>
                </div>

                {/* Meta Info */}
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-100">
                  <div>
                    <div className="text-[9px] font-bold text-gray-400 uppercase">Responsável</div>
                    <div className="text-[11px] font-black text-gray-900">{item.responsible}</div>
                  </div>
                  <div>
                    <div className="text-[9px] font-bold text-gray-400 uppercase">Última Atualização</div>
                    <div className="text-[11px] font-black text-gray-900">{item.updated}</div>
                  </div>
                </div>

                {item.link && (
                  <a 
                    href={item.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-xs hover:bg-black transition-all group-hover:scale-[1.02]"
                  >
                    Abrir Sistema <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Drive Migration Details (Sub-Dashboard) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-10 bg-gray-900 rounded-[40px] text-white overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[100px] rounded-full" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
                <Database className="w-5 h-5 text-blue-400" />
              </div>
              <h4 className="text-xl font-black uppercase tracking-tight">Detalhamento da Migração de Dados</h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <div className="text-[10px] font-black text-green-400 uppercase tracking-[0.2em]">Concluído (100%)</div>
                <div className="flex flex-wrap gap-2">
                  {['Logística', 'Compras', 'Almoxarifado', 'Marketing'].map(tag => (
                    <span key={tag} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">Finalizando (90%)</div>
                <div className="space-y-3">
                  {[
                    { name: 'Financeiro', note: 'Falta comunicar, retirar do atendimento e atualizar arquivos.' },
                    { name: 'Manutenção', note: 'Pastas movidas. Falta comunicar e atualizar arquivos.' }
                  ].map(dept => (
                    <div key={dept.name} className="p-4 bg-white/5 rounded-2xl border border-white/10">
                      <div className="text-xs font-bold mb-1">{dept.name}</div>
                      <div className="text-[10px] text-gray-400">{dept.note}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-[10px] font-black text-red-400 uppercase tracking-[0.2em]">Em Análise (20%)</div>
                <div className="space-y-3">
                  {[
                    { name: 'Comercial', note: 'Migração integral pendente. Parado na análise de pastas.' },
                    { name: 'Contábil', note: 'Vários arquivos. Parado na análise de pastas.' }
                  ].map(dept => (
                    <div key={dept.name} className="p-4 bg-white/5 rounded-2xl border border-white/10">
                      <div className="text-xs font-bold mb-1">{dept.name}</div>
                      <div className="text-[10px] text-gray-400">{dept.note}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const Planning = () => {
  const steps = [
    { 
      id: "01", 
      title: "Análise dos Projetos", 
      date: "26/03/2026", 
      desc: "Levantamento completo de todos os sistemas em desenvolvimento. Identificação e correção de pendências e fechamento de pontas soltas.", 
      icon: <Search className="w-6 h-6" />,
      color: "red" 
    },
    { 
      id: "02", 
      title: "Documentação Stack", 
      date: "30/03/2026", 
      desc: "Padronização das tecnologias utilizadas. Documentação de arquitetura dos sistemas e organização da base técnica para escalabilidade.", 
      icon: <Code className="w-6 h-6" />,
      color: "gray" 
    },
    { 
      id: "03", 
      title: "Planejamento NITHUB", 
      date: "Abril/2026", 
      desc: "Estudo de integração entre sistemas, comunicação entre módulos e formação da intranet da Nordeste Locações.", 
      icon: <Layers className="w-6 h-6" />,
      color: "red" 
    },
    { 
      id: "04", 
      title: "Estudo de Migração", 
      date: "01/04 a 15/04", 
      desc: "Análise para estruturação de banco de dados unificado. Planejamento da padronização das informações.", 
      icon: <Database className="w-6 h-6" />,
      color: "gray" 
    },
  ];

  return (
    <div className="py-32 px-6 bg-gray-50 relative overflow-hidden" id="planejamento">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] font-black text-[#C00000] mb-4 block">Roadmap Operacional</span>
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter">
              Nosso Plano <span className="text-[#C00000]">Passo a Passo</span>
            </h2>
          </div>
          <p className="text-gray-500 max-w-md text-sm leading-relaxed">
            Uma jornada dividida em 4 etapas estratégicas para evoluir de um ambiente local para uma estrutura online, escalável e centralizada.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div 
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 bg-white rounded-[40px] border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-gray-200 transition-all hover:-translate-y-2"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-colors ${
                step.color === 'red' ? 'bg-red-50 text-[#C00000] group-hover:bg-[#C00000] group-hover:text-white' : 'bg-gray-50 text-gray-400 group-hover:bg-gray-900 group-hover:text-white'
              }`}>
                {step.icon}
              </div>
              
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[10px] font-black text-[#C00000] bg-red-50 px-2 py-1 rounded uppercase tracking-widest">{step.id}</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{step.date}</span>
              </div>

              <h3 className="text-xl font-black text-gray-900 mb-4 group-hover:text-[#C00000] transition-colors">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const GatewayConcept = () => (
  <div className="py-32 px-6 bg-white relative overflow-hidden">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[10px] uppercase tracking-[0.4em] font-black text-[#C00000] mb-4 block">Projeção Futura</span>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter mb-8">
            O Projeto <span className="text-[#C00000]">NIT Gateway</span>
          </h2>
          
          <div className="space-y-8">
            {[
              { 
                title: "Conexão Inteligente (Em Projeto)", 
                desc: "Planejado para unir o mundo externo à nossa rede interna de forma transparente.",
                icon: <Globe className="w-5 h-5" />
              },
              { 
                title: "Tradução de Domínios", 
                desc: "Estudo de conversão de requisições de domínio em caminhos de sistema específicos.",
                icon: <Code className="w-5 h-5" />
              },
              { 
                title: "Segurança em Camadas", 
                desc: "Projeção de barreira de proteção, roteamento e firewall de aplicação.",
                icon: <ShieldCheck className="w-5 h-5" />
              }
            ].map((item, i) => (
              <div key={i} className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center shrink-0 text-[#C00000]">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute inset-0 bg-red-500/5 blur-[100px] rounded-full" />
          <Terminal title="nginx-gateway.conf">
            <div className="text-blue-400"># Gateway de Entrada NIT</div>
            <div className="text-purple-400">upstream <span className="text-white">nithub_backend</span> {'{'}</div>
            <div className="pl-4 text-white">server localhost:3000;</div>
            <div className="text-purple-400">{'}'}</div>
            <br />
            <div className="text-blue-400">server {'{'}</div>
            <div className="pl-4 text-purple-400">server_name <span className="text-green-400">*.nordeste.com.br;</span></div>
            <div className="pl-4 text-purple-400">location / {'{'}</div>
            <div className="pl-8 text-white">proxy_pass http://nithub_backend;</div>
            <div className="pl-8 text-white">proxy_set_header Host $host;</div>
            <div className="pl-4 text-purple-400">{'}'}</div>
            <div className="text-blue-400">{'}'}</div>
          </Terminal>
          
          <div className="mt-8 p-6 bg-gray-50 rounded-3xl border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="w-4 h-4 text-[#C00000]" />
              <span className="text-xs font-black uppercase tracking-widest text-gray-900">Performance Nativa</span>
            </div>
            <p className="text-[11px] text-gray-500 leading-relaxed">
              Diferente de hospedagens comuns, nossa proposta de infraestrutura prevê o uso de um Gateway Inteligente. Isso permitirá que cada sistema tenha seu próprio banco SQLite isolado, garantindo que uma falha em um módulo não afete os outros.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  </div>
);

const Architecture = () => (
  <div className="min-h-screen py-24 px-6 bg-white flex flex-col justify-center overflow-hidden">
    <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div>
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#C00000] mb-2 block">Proposta Técnica</span>
        <h2 className="text-4xl font-black text-gray-900 uppercase mb-8">Arquitetura <span className="text-[#C00000]">Projetada</span></h2>
        
        <div className="space-y-8">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
              <Globe className="w-6 h-6 text-[#C00000]" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900">Gateway NGINX (A Projetar)</h4>
              <p className="text-sm text-gray-500">Planejado para ser o cérebro do roteamento. Decidirá qual sistema responde baseado no subdomínio.</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
              <Cpu className="w-6 h-6 text-gray-600" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900">VPS (Em Análise de Custo)</h4>
              <p className="text-sm text-gray-500">Infraestrutura central em estudo. Avaliando planos KVM para suportar múltiplos sistemas.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
              <Database className="w-6 h-6 text-[#C00000]" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900">SQLite Isolado (Padrão NIT)</h4>
              <p className="text-sm text-gray-500">Cada sistema manterá seu próprio banco de dados leve e local. Independência total como premissa.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          className="relative z-10"
        >
          <div className="bg-gray-900 p-8 rounded-3xl shadow-2xl text-white border border-white/10">
            <div className="flex flex-col items-center gap-6">
              <div className="px-4 py-2 bg-white/10 rounded-lg border border-white/20 text-xs font-mono">
                nordeste.com.br
              </div>
              <ChevronRight className="rotate-90 opacity-30" />
              <div className="w-full p-4 bg-[#C00000] rounded-xl text-center font-bold text-sm shadow-xl shadow-red-900/40">
                NGINX GATEWAY
              </div>
              <div className="grid grid-cols-3 gap-4 w-full">
                {['Sistema 1', 'Sistema 2', 'Sistema 3'].map((s, i) => (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <ChevronRight className="rotate-90 opacity-30" />
                    <div className="w-full p-3 bg-white/5 rounded-lg border border-white/10 text-[10px] text-center">
                      <div className="font-bold mb-1">{s}</div>
                      <div className="opacity-40">Node + SQLite</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl" />
      </div>
    </div>
  </div>
);

const Simulations = () => {
  const [activeTab, setActiveTab] = useState('dns');

  const tabs = [
    { id: 'dns', label: 'DNS (Registro.br)', icon: Globe },
    { id: 'vps', label: 'VPS (Hostinger)', icon: Server },
    { id: 'nginx', label: 'NGINX (Config)', icon: Settings },
    { id: 'deploy', label: 'Deploy (PM2)', icon: TerminalIcon },
  ];

  return (
    <div className="min-h-screen py-24 px-6 bg-gray-50 flex flex-col justify-center">
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#C00000] mb-2 block">Simulação Real</span>
          <h2 className="text-4xl font-black text-gray-900 uppercase">O Painel de <span className="text-[#C00000]">Controle</span></h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-full text-xs font-bold flex items-center gap-2 transition-all ${
                activeTab === tab.id 
                ? 'bg-[#C00000] text-white shadow-lg' 
                : 'bg-white text-gray-500 hover:bg-gray-100'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'dns' && (
              <MockupWindow title="registro.br/painel/nordeste.com.br">
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-900">Zona de DNS</h3>
                    <button className="px-3 py-1 bg-blue-600 text-white text-[10px] rounded font-bold">Nova Entrada</button>
                  </div>
                  <div className="border rounded-lg overflow-hidden">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-gray-50 border-b">
                        <tr>
                          <th className="px-4 py-3 font-bold text-gray-400 uppercase">Tipo</th>
                          <th className="px-4 py-3 font-bold text-gray-400 uppercase">Nome</th>
                          <th className="px-4 py-3 font-bold text-gray-400 uppercase">Valor (IP)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        <tr>
                          <td className="px-4 py-3 font-mono text-blue-600">A</td>
                          <td className="px-4 py-3 font-bold">@</td>
                          <td className="px-4 py-3 text-gray-500">145.223.10.55</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-3 font-mono text-blue-600">A</td>
                          <td className="px-4 py-3 font-bold">sistema</td>
                          <td className="px-4 py-3 text-gray-500">145.223.10.55</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-3 font-mono text-blue-600">A</td>
                          <td className="px-4 py-3 font-bold">api</td>
                          <td className="px-4 py-3 text-gray-500">145.223.10.55</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-[10px] text-gray-400 italic">&quot;Aqui definimos para onde o domínio aponta. Subdomínios ilimitados sem custo.&quot;</p>
                </div>
              </MockupWindow>
            )}

            {activeTab === 'vps' && (
              <MockupWindow 
                title="hpanel.hostinger.com/vps/kvm-2"
                sidebar={
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-[#C00000] font-bold text-[10px] uppercase">
                      <LayoutDashboard className="w-3 h-3" /> Dashboard
                    </div>
                    {['VPS', 'IP', 'Terminal', 'Backups'].map(item => (
                      <div key={item} className="flex items-center gap-2 text-gray-400 font-bold text-[10px] uppercase hover:text-gray-600 cursor-pointer">
                        <ChevronRight className="w-3 h-3" /> {item}
                      </div>
                    ))}
                  </div>
                }
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Status do Servidor</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="font-bold text-gray-900">🟢 Online</span>
                    </div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Endereço IP</span>
                    <span className="font-mono text-gray-900">145.223.10.55</span>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Memória RAM</span>
                    <div className="w-full bg-gray-200 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-[#C00000] h-full w-[35%]" />
                    </div>
                    <span className="text-[10px] text-gray-500 mt-1 block">2.8GB / 8GB Utilizado</span>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Processamento</span>
                    <div className="w-full bg-gray-200 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-blue-500 h-full w-[15%]" />
                    </div>
                    <span className="text-[10px] text-gray-500 mt-1 block">2 vCPUs - 15% Load</span>
                  </div>
                </div>
              </MockupWindow>
            )}

            {activeTab === 'nginx' && (
              <Terminal title="nginx.conf">
                <div className="text-blue-400">server {'{'}</div>
                <div className="pl-4 text-purple-400">listen <span className="text-white">80;</span></div>
                <div className="pl-4 text-purple-400">server_name <span className="text-green-400">sistema.nordeste.com.br;</span></div>
                <br />
                <div className="pl-4 text-blue-400">location / {'{'}</div>
                <div className="pl-8 text-purple-400">proxy_pass <span className="text-green-400">http://localhost:3001;</span></div>
                <div className="pl-8 text-purple-400">proxy_http_version <span className="text-white">1.1;</span></div>
                <div className="pl-8 text-purple-400">proxy_set_header <span className="text-white">Upgrade $http_upgrade;</span></div>
                <div className="pl-4 text-blue-400">{'}'}</div>
                <div className="text-blue-400">{'}'}</div>
                <div className="mt-4 text-gray-500 italic"># O NGINX é o cérebro de roteamento. Ele decide qual sistema responde.</div>
              </Terminal>
            )}

            {activeTab === 'deploy' && (
              <Terminal title="root@vps-nit:~">
                <div className="flex gap-2">
                  <span className="text-green-400">$</span>
                  <span>git clone https://github.com/nit/sistema1</span>
                </div>
                <div className="text-gray-500">Cloning into &apos;sistema1&apos;... done.</div>
                <div className="flex gap-2">
                  <span className="text-green-400">$</span>
                  <span>npm install</span>
                </div>
                <div className="text-gray-500">added 142 packages in 4s</div>
                <div className="flex gap-2">
                  <span className="text-green-400">$</span>
                  <span>pm2 start app.js --name &quot;sistema1&quot;</span>
                </div>
                <div className="mt-4 border border-white/10 rounded p-2">
                  <div className="grid grid-cols-4 text-[10px] font-bold text-gray-500 uppercase border-b border-white/10 pb-1 mb-1">
                    <span>App Name</span>
                    <span>Status</span>
                    <span>CPU</span>
                    <span>Mem</span>
                  </div>
                  <div className="grid grid-cols-4 text-[10px]">
                    <span className="text-green-400">sistema1</span>
                    <span className="text-green-400">online</span>
                    <span>0.2%</span>
                    <span>45MB</span>
                  </div>
                  <div className="grid grid-cols-4 text-[10px]">
                    <span className="text-green-400">portal-nit</span>
                    <span className="text-green-400">online</span>
                    <span>0.1%</span>
                    <span>38MB</span>
                  </div>
                </div>
              </Terminal>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

const Scalability = () => (
  <div className="min-h-screen py-24 px-6 bg-white flex flex-col justify-center">
    <div className="max-w-4xl mx-auto w-full text-center">
      <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#C00000] mb-2 block">Visão de Futuro</span>
      <h2 className="text-4xl font-black text-gray-900 uppercase mb-16">Escalabilidade <span className="italic serif">Infinita</span></h2>
      
      <div className="relative py-12">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2" />
        
        <div className="grid grid-cols-3 gap-4 relative z-10">
          {[
            { label: 'Fase 1', desc: '1 VPS → 3 Sistemas', active: true },
            { label: 'Fase 2', desc: '1 VPS → 10 Sistemas', active: false },
            { label: 'Fase 3', desc: '+ VPS → Clusterização', active: false },
          ].map((f, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className={`w-4 h-4 rounded-full mb-4 border-4 border-white shadow-md ${f.active ? 'bg-[#C00000]' : 'bg-gray-300'}`} />
              <h4 className={`font-bold text-sm mb-1 ${f.active ? 'text-gray-900' : 'text-gray-400'}`}>{f.label}</h4>
              <p className="text-[10px] text-gray-400 uppercase font-bold">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 bg-gray-50 rounded-3xl text-left border border-gray-100">
          <ShieldCheck className="w-8 h-8 text-[#C00000] mb-4" />
          <h4 className="font-bold text-gray-900 mb-2">Controle Total</h4>
          <p className="text-sm text-gray-500">Independência de plataformas terceiras. Nós somos os donos da nossa infraestrutura.</p>
        </div>
        <div className="p-8 bg-gray-50 rounded-3xl text-left border border-gray-100">
          <Zap className="w-8 h-8 text-blue-500 mb-4" />
          <h4 className="font-bold text-gray-900 mb-2">Baixo Custo</h4>
          <p className="text-sm text-gray-500">Redução drástica de custos operacionais ao centralizar múltiplos serviços em uma VPS.</p>
        </div>
      </div>
    </div>
  </div>
);

const TechnicalGuide = () => (
  <div className="min-h-screen py-24 px-6 bg-gray-900 text-white flex flex-col justify-center">
    <div className="max-w-6xl mx-auto w-full">
      <div className="mb-16">
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#C00000] mb-2 block">Plano de Implementação</span>
        <h2 className="text-4xl font-black uppercase">Passo a Passo <span className="text-[#C00000]">Planejado</span></h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
            <h4 className="font-bold text-red-500 mb-4 flex items-center gap-2">
              <Globe className="w-4 h-4" /> 1. Domínio (Registro.br)
            </h4>
            <ul className="text-xs space-y-3 text-gray-400">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3 h-3 text-green-500 mt-0.5 shrink-0" />
                <span>Subdomínios são <span className="text-white font-bold">GRÁTIS</span> e ilimitados.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3 h-3 text-green-500 mt-0.5 shrink-0" />
                <span>Custo anual: <span className="text-white font-bold">~R$ 40,00</span>.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3 h-3 text-green-500 mt-0.5 shrink-0" />
                <span>Apontar Tipo A para o IP da VPS.</span>
              </li>
            </ul>
          </div>

          <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
            <h4 className="font-bold text-blue-400 mb-4 flex items-center gap-2">
              <Server className="w-4 h-4" /> 2. VPS (Hostinger)
            </h4>
            <ul className="text-xs space-y-3 text-gray-400">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3 h-3 text-green-500 mt-0.5 shrink-0" />
                <span>Plano KVM 2 (8GB RAM / 2 vCPU).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3 h-3 text-green-500 mt-0.5 shrink-0" />
                <span>Custo mensal: <span className="text-white font-bold">~R$ 45,00</span>.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3 h-3 text-green-500 mt-0.5 shrink-0" />
                <span>Sistema Operacional: Ubuntu 22.04 LTS.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-2">
          <Terminal title="Configuração Inicial">
            <div className="text-gray-500"># 1. Instalar Stack Básica</div>
            <div className="text-white">sudo apt update && sudo apt install nginx nodejs npm -y</div>
            <div className="text-white">npm install -g pm2</div>
            <br />
            <div className="text-gray-500"># 2. Criar Estrutura de Pastas</div>
            <div className="text-white">mkdir -p /var/www/nithub</div>
            <br />
            <div className="text-gray-500"># 3. Configurar SSL (HTTPS Grátis)</div>
            <div className="text-white">sudo apt install certbot python3-certbot-nginx</div>
            <div className="text-white">sudo certbot --nginx</div>
            <br />
            <div className="text-gray-500"># 4. Deploy via Git</div>
            <div className="text-white">cd /var/www/nithub && git clone [repo_url]</div>
            <div className="text-white">npm install && pm2 start app.js --name &quot;nithub&quot;</div>
          </Terminal>
        </div>
      </div>
    </div>
  </div>
);

const Footer = () => (
  <footer className="py-24 px-6 bg-white text-center border-t border-gray-100">
    <NITLogo className="mx-auto mb-8 opacity-50 grayscale" />
    <h3 className="text-2xl font-black text-gray-900 uppercase mb-4">
      Infraestrutura em Plataforma. <br />
      Sistemas em <span className="text-[#C00000]">Ativos Escaláveis</span>.
    </h3>
    <p className="text-sm text-gray-400 font-medium uppercase tracking-widest">Nordeste Locações © 2026</p>
  </footer>
);

// --- Main Page ---

export default function PresentationPage() {
  return (
    <main className="bg-white font-sans selection:bg-red-100 selection:text-[#C00000] relative">
      {/* Background Grid */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative z-10">
        <Hero />
        <MeetingSummary />
        <Deliveries />
        <div id="planejamento"><Planning /></div>
        <GatewayConcept />
        <div id="arquitetura"><Architecture /></div>
        <Simulations />
        <Scalability />
        <div id="guia"><TechnicalGuide /></div>
        <Footer />
      </div>
    </main>
  );
}
