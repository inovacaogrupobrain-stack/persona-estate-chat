import renatoPrompt from "./persona-prompts/renato.txt?raw";
import claudiaPrompt from "./persona-prompts/claudia.txt?raw";
import rodrigoPrompt from "./persona-prompts/rodrigo.txt?raw";
import sergioCePrompt from "./persona-prompts/sergio_ce.txt?raw";
import henriqueCePrompt from "./persona-prompts/henrique_ce.txt?raw";
import esterCePrompt from "./persona-prompts/ester_ce.txt?raw";
import paulaCePrompt from "./persona-prompts/paula_ce.txt?raw";
import andersonPrudentePrompt from "./persona-prompts/anderson_prudente.txt?raw";
import sergioPrudentePrompt from "./persona-prompts/sergio_prudente.txt?raw";
import gilmarNovakPrompt from "./persona-prompts/gilmar_novak.txt?raw";
import thiagoTeodoroPrompt from "./persona-prompts/thiago_teodoro.txt?raw";
import andreBordignonPrompt from "./persona-prompts/andre_bordignon.txt?raw";
import viniciusQueirozPrompt from "./persona-prompts/vinicius_queiroz.txt?raw";
import cristianoAlbuquerquePrompt from "./persona-prompts/cristiano_albuquerque.txt?raw";
import franciscoBezerraPrompt from "./persona-prompts/francisco_bezerra.txt?raw";
import alexandreHolandaPrompt from "./persona-prompts/alexandre_holanda.txt?raw";
import andersonMoreiraPrompt from "./persona-prompts/anderson_moreira.txt?raw";
import joseEduardoFontenelePrompt from "./persona-prompts/jose_eduardo_fontenele.txt?raw";
import eduardoBenevidesPrompt from "./persona-prompts/eduardo_benevides.txt?raw";
import luanaVasconcelosPrompt from "./persona-prompts/luana_vasconcelos.txt?raw";
import arethuzaLinharesPrompt from "./persona-prompts/arethuza_linhares.txt?raw";
import rafaelSarmentoPrompt from "./persona-prompts/rafael_sarmento.txt?raw";
import camilaLeaoPrompt from "./persona-prompts/camila_leao.txt?raw";
import milenaSampaioPrompt from "./persona-prompts/milena_sampaio.txt?raw";
import nicaciaBarretoPrompt from "./persona-prompts/nicacia_barreto.txt?raw";
import lucasPedreiraPrompt from "./persona-prompts/lucas_pedreira.txt?raw";
import phillipVianaPrompt from "./persona-prompts/phillip_viana.txt?raw";
import erickTourinhoPrompt from "./persona-prompts/erick_tourinho.txt?raw";

import centro1Prompt from "./persona-prompts/salvador_centro_1_nivaldo_araujo.txt?raw";
import centro2Prompt from "./persona-prompts/salvador_centro_2_jenner_valadares.txt?raw";
import centro3Prompt from "./persona-prompts/salvador_centro_3_andre_souto.txt?raw";
import centro4Prompt from "./persona-prompts/salvador_centro_4_antonio_queiroz.txt?raw";

import fortalezaMm1Prompt from "./persona-prompts/fortalezamm_1_cassiano_rolim.txt?raw";
import fortalezaMm2Prompt from "./persona-prompts/fortalezamm_2_marcoantonio_prado.txt?raw";
import fortalezaMm3Prompt from "./persona-prompts/fortalezamm_3_rayssa_pinheiro.txt?raw";

import recife1Prompt from "./persona-prompts/recife_1_filipe_arruda.txt?raw";
import recife2Prompt from "./persona-prompts/recife_2_raniery_wanderley.txt?raw";

import pituba1Prompt from "./persona-prompts/salvador_pituba_1_carlos_gusmao.txt?raw";
import pituba2Prompt from "./persona-prompts/salvador_pituba_2_andre_pinho.txt?raw";
import pituba3Prompt from "./persona-prompts/salvador_pituba_3_mariana_lordelo.txt?raw";

import otacilio1Prompt from "./persona-prompts/fortalezammotacilio_1_sinclair_moreira.txt?raw";
import otacilio2Prompt from "./persona-prompts/fortalezammotacilio_2_mirele_castelo.txt?raw";
import vca1Prompt from "./persona-prompts/vitoriaconquista_1_pedro_valadares.txt?raw";
import vca2Prompt from "./persona-prompts/vitoriaconquista_2_rosamaria_caldeira.txt?raw";
import vca3Prompt from "./persona-prompts/vitoriaconquista_3_laura_meireles.txt?raw";
import vca4Prompt from "./persona-prompts/vitoriaconquista_4_rodrigo_santana.txt?raw";

const PROMPTS: Record<string, string> = {
  renato: renatoPrompt,
  claudia: claudiaPrompt,
  rodrigo: rodrigoPrompt,
  sergio_ce: sergioCePrompt,
  henrique_ce: henriqueCePrompt,
  ester_ce: esterCePrompt,
  paula_ce: paulaCePrompt,
  anderson_prudente: andersonPrudentePrompt,
  sergio_prudente: sergioPrudentePrompt,
  gilmar_novak: gilmarNovakPrompt,
  thiago_teodoro: thiagoTeodoroPrompt,
  andre_bordignon: andreBordignonPrompt,
  vinicius_queiroz: viniciusQueirozPrompt,
  cristiano_albuquerque: cristianoAlbuquerquePrompt,
  francisco_bezerra: franciscoBezerraPrompt,
  alexandre_holanda: alexandreHolandaPrompt,
  anderson_moreira: andersonMoreiraPrompt,
  jose_eduardo_fontenele: joseEduardoFontenelePrompt,
  eduardo_benevides: eduardoBenevidesPrompt,
  luana_vasconcelos: luanaVasconcelosPrompt,
  arethuza_linhares: arethuzaLinharesPrompt,
  rafael_sarmento: rafaelSarmentoPrompt,
  camila_leao: camilaLeaoPrompt,
  milena_sampaio: milenaSampaioPrompt,
  nicacia_barreto: nicaciaBarretoPrompt,
  lucas_pedreira: lucasPedreiraPrompt,
  phillip_viana: phillipVianaPrompt,
  erick_tourinho: erickTourinhoPrompt,
  salvador_centro_nivaldo_araujo: centro1Prompt,
  salvador_centro_jenner_valadares: centro2Prompt,
  salvador_centro_andre_souto: centro3Prompt,
  salvador_centro_antonio_queiroz: centro4Prompt,
  fortalezamm_cassiano_rolim: fortalezaMm1Prompt,
  fortalezamm_marco_prado: fortalezaMm2Prompt,
  fortalezamm_rayssa_pinheiro: fortalezaMm3Prompt,
  recife_filipe_arruda: recife1Prompt,
  recife_raniery_wanderley: recife2Prompt,
  salvador_pituba_carlos_gusmao: pituba1Prompt,
  salvador_pituba_andre_pinho: pituba2Prompt,
  salvador_pituba_mariana_lordelo: pituba3Prompt,
  fortalezammotacilio_sinclair_moreira: otacilio1Prompt,
  fortalezammotacilio_mirele_castelo: otacilio2Prompt,
  vitoriaconquista_pedro_valadares: vca1Prompt,
  vitoriaconquista_rosamaria_caldeira: vca2Prompt,
  vitoriaconquista_laura_meireles: vca3Prompt,
  vitoriaconquista_rodrigo_santana: vca4Prompt,
};

export function getSystemPrompt(personaId: string, forcedInterest?: string | null): string {
  const base = PROMPTS[personaId];
  if (!base) throw new Error(`Unknown persona: ${personaId}`);
  if (!forcedInterest) return base.trim();
  return (
    base.trim() +
    `\n\n[INSTRUÇÃO DO ENTREVISTADOR]: O nível de interesse deve ser ${forcedInterest} nesta e nas próximas respostas, até mudança natural ou novo ajuste.`
  );
}
