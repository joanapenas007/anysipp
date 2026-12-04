import React from 'react';
import { AlertCircle, ArrowRight, RotateCcw, X } from 'lucide-react';
import { motion } from 'motion/react';
import { BotanicalMotif, MediaFrame } from '../components/MediaFrame';
import { getIngredientById } from '../data/drinks';
import type { ResultViewState, ScoredDrink, ScreenId } from '../types/anysip';

const EASE = [0.16, 1, 0.3, 1] as const;

interface ResultsPageProps {
  selectedIds: string[];
  scoredDrinks: ScoredDrink[];
  viewState: ResultViewState;
  onSetViewState: (state: ResultViewState) => void;
  onToggleIngredient: (id: string) => void;
  onClearSelection: () => void;
  onLoadSampleSelection: () => void;
  onSelectDrink: (id: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({
  selectedIds,
  scoredDrinks,
  viewState,
  onSetViewState,
  onToggleIngredient,
  onClearSelection,
  onLoadSampleSelection,
  onSelectDrink,
  onNavigate,
}) => {
  const resolvedState =
    viewState === 'auto'
      ? selectedIds.length === 0
        ? 'vazio'
        : scoredDrinks.length === 0
          ? 'sem-resultados'
          : 'sucesso'
      : viewState;

  const visibleDrinks = resolvedState === 'sucesso' && scoredDrinks.length === 0 ? [] : scoredDrinks;

  return (
    <section
      aria-label="Resultados de bebidas"
      className="max-w-[1280px] mx-auto px-4 md:px-8 pt-6 pb-24 md:py-10 text-canvas"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-canvas/15">
        <div>
          <p className="text-[12px] font-mono font-medium text-blush">Combinações encontradas</p>
          <h1 className="mt-1 font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-bold leading-[1.0] tracking-[-0.03em] text-canvas headline-balance">
            {resolvedState === 'sucesso' ? (
              <>
                Bebidas para o que{' '}
                <em className="font-serif italic font-semibold text-[1.12em] tracking-[-0.015em] text-blush">
                  tens agora
                </em>
              </>
            ) : resolvedState === 'vazio' ? (
              'Sem ingredientes selecionados'
            ) : resolvedState === 'sem-resultados' ? (
              'Nenhuma bebida encontrada'
            ) : (
              'Erro ao carregar sugestões'
            )}
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('seletor')}
            className="min-h-[44px] px-5 rounded-full bg-blush text-olive text-[13px] font-semibold hover:bg-lime transition-colors cursor-pointer whitespace-nowrap"
          >
            Editar ingredientes
          </button>
          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={onClearSelection}
              className="min-h-[44px] px-5 rounded-full border border-blush/45 text-[13px] font-medium text-blush hover:bg-blush hover:text-olive transition-colors cursor-pointer whitespace-nowrap"
            >
              Limpar
            </button>
          )}
        </div>
      </div>

      {selectedIds.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 py-4 border-b border-canvas/15">
          <span className="text-[12.5px] font-medium text-canvas/75 mr-1">Em casa:</span>
          {selectedIds.map((id) => {
            const ing = getIngredientById(id);
            if (!ing) return null;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onToggleIngredient(id)}
                aria-label={`Remover ${ing.name}`}
                className="min-h-[38px] px-3.5 py-1 rounded-full border border-blush/40 bg-white/[0.05] text-[12.5px] font-medium text-canvas inline-flex items-center gap-1.5 hover:bg-blush hover:text-olive hover:border-blush transition-colors cursor-pointer"
              >
                <span>{ing.name}</span>
                <X className="w-3.5 h-3.5" strokeWidth={1.85} />
              </button>
            );
          })}
        </div>
      )}

      {resolvedState === 'vazio' && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: EASE }}
          className="mt-8 rounded-[32px] border border-canvas/15 bg-white/[0.04] p-8 md:p-14 flex flex-col items-start max-w-2xl"
        >
          <div className="p-3 rounded-2xl bg-blush border border-blush mb-5">
            <BotanicalMotif motif="glass-tall" className="w-10 h-10" />
          </div>
          <p className="text-[12px] font-mono font-medium text-blush">Estado vazio</p>
          <h2 className="mt-1 font-display text-[28px] font-medium text-canvas headline-balance">
            Ainda não escolheste ingredientes.
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-canvas/80">
            Marca pelo menos um ingrediente do teu frigorífico ou despensa para calcularmos quantos
            ingredientes já tens em cada bebida.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                onSetViewState('auto');
                onNavigate('seletor');
              }}
              className="min-h-[46px] px-6 rounded-full bg-blush text-olive text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer hover:bg-lime transition-colors"
            >
              <span>Ir para o seletor</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                onSetViewState('auto');
                onLoadSampleSelection();
              }}
              className="min-h-[46px] px-6 rounded-full border border-blush/45 text-blush text-[13.5px] font-medium hover:bg-blush hover:text-olive cursor-pointer transition-colors"
            >
              Carregar seleção exemplo
            </button>
          </div>
        </motion.div>
      )}

      {resolvedState === 'sem-resultados' && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: EASE }}
          className="mt-8 rounded-[32px] border border-canvas/15 bg-white/[0.04] p-8 md:p-14 flex flex-col items-start max-w-2xl"
        >
          <div className="p-3 rounded-2xl bg-blush border border-blush mb-5">
            <BotanicalMotif motif="glass-coupe" className="w-10 h-10" />
          </div>
          <p className="text-[12px] font-mono font-medium text-blush">Sem resultados</p>
          <h2 className="mt-1 font-display text-[28px] font-medium text-canvas headline-balance">
            Nenhuma receita combina com estes ingredientes.
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-canvas/80">
            Experimenta acrescentar uma base líquida (bebida de aveia ou água tónica) ou explora
            todas as receitas disponíveis no catálogo.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                onSetViewState('auto');
                onNavigate('seletor');
              }}
              className="min-h-[46px] px-6 rounded-full bg-blush text-olive text-[13.5px] font-semibold cursor-pointer hover:bg-lime transition-colors"
            >
              Ajustar ingredientes
            </button>
            <button
              type="button"
              onClick={() => {
                onSetViewState('auto');
                onNavigate('receitas');
              }}
              className="min-h-[46px] px-6 rounded-full border border-blush/45 text-blush text-[13.5px] font-medium hover:bg-blush hover:text-olive cursor-pointer transition-colors"
            >
              Explorar catálogo completo
            </button>
          </div>
        </motion.div>
      )}

      {resolvedState === 'erro' && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: EASE }}
          role="alert"
          className="mt-8 rounded-[32px] border border-blush/35 bg-white/[0.05] text-canvas p-8 md:p-14 flex flex-col items-start max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[12px] font-medium text-blush">
            <AlertCircle className="w-4 h-4" strokeWidth={2} />
            <span>Estado de erro</span>
          </div>
          <h2 className="mt-2 font-display text-[28px] font-medium headline-balance">
            Não foi possível calcular as combinações.
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-canvas/80">
            Ocorreu uma falha temporária ao cruzar os teus ingredientes com o índice de bebidas. Os
            teus ingredientes continuam guardados nesta sessão.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onSetViewState('auto')}
              className="min-h-[46px] px-6 rounded-full bg-blush text-olive text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer hover:bg-lime transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Tentar novamente</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onSetViewState('auto');
                onNavigate('receitas');
              }}
              className="min-h-[46px] px-6 rounded-full border border-blush/45 text-blush text-[13.5px] font-medium hover:bg-blush hover:text-olive cursor-pointer transition-colors"
            >
              Abrir catálogo direto
            </button>
          </div>
        </motion.div>
      )}

      {resolvedState === 'sucesso' && (
        <div className="mt-6">
          <p className="text-[14px] text-canvas/85 mb-5">
            <span className="font-semibold text-blush tabular-nums">
              {visibleDrinks.length}{' '}
              {visibleDrinks.length === 1 ? 'bebida pronta ou próxima' : 'bebidas prontas ou próximas'}
            </span>{' '}
            — ordenadas pelos ingredientes que já tens.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {visibleDrinks.map((item, idx) => {
              const { recipe, haveCount, totalCount, missingNames, ratio } = item;
              const isHero = idx === 0 && visibleDrinks.length > 1;
              const matchLabel = `tens ${haveCount} de ${totalCount}`;

              return (
                <motion.article
                  key={recipe.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, delay: Math.min(idx * 0.05, 0.28), ease: EASE }}
                  whileHover={{ y: -4 }}
                  className={`group rounded-[28px] border border-canvas/15 bg-white/[0.04] hover:border-blush transition-colors duration-200 p-2.5 flex flex-col ${
                    isHero ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectDrink(recipe.id)}
                    className={`text-left cursor-pointer w-full h-full flex flex-col ${
                      isHero ? 'md:grid md:grid-cols-12 md:gap-4' : ''
                    }`}
                  >
                    <div
                      className={`p-2 md:p-4 flex items-center justify-center ${
                        isHero
                          ? 'md:col-span-6 aspect-[4/3] md:aspect-auto md:min-h-[290px]'
                          : 'aspect-[4/3] w-full'
                      }`}
                    >
                      <MediaFrame
                        media={recipe.media}
                        surface="transparent"
                        className="w-full h-full"
                        imgClassName="group-hover:scale-[1.05]"
                      />
                    </div>

                    <div
                      className={`p-3.5 md:p-4 flex flex-col justify-between flex-1 ${
                        isHero ? 'md:col-span-6 md:p-5' : ''
                      }`}
                    >
                      <div>
                        <p className="text-[12px] text-canvas/65">
                          {recipe.category} · {recipe.prepMinutes} min ·{' '}
                          <span className={recipe.hasAlcohol ? 'text-blush font-medium' : ''}>
                            {recipe.alcoholLabel}
                          </span>
                        </p>
                        <h2
                          className={`mt-2 font-display font-medium text-canvas leading-[1.05] tracking-[-0.025em] headline-balance ${
                            isHero ? 'text-[28px] md:text-[34px]' : 'text-[23px]'
                          }`}
                        >
                          {recipe.name}
                        </h2>
                        {isHero && (
                          <p className="mt-2.5 text-[14.5px] text-canvas/75 leading-relaxed">
                            {recipe.subtitle}
                          </p>
                        )}
                      </div>

                      <div className="mt-5 pt-4 border-t border-canvas/15">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-mono text-[14.5px] font-semibold tabular-nums text-blush">
                            {matchLabel}
                          </span>
                          <span className="text-[12px] text-canvas/65 truncate">
                            {missingNames.length === 0
                              ? 'tens tudo em casa'
                              : `falta: ${missingNames.join(', ')}`}
                          </span>
                        </div>

                        <div className="mt-2.5 h-[6px] rounded-full w-full bg-canvas/15 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              ratio === 1 ? 'bg-blush' : 'bg-lime'
                            }`}
                            style={{ width: `${Math.round(ratio * 100)}%` }}
                          />
                        </div>

                        <div className="mt-3.5 flex items-center justify-between text-[13px] font-medium text-canvas">
                          <span className="group-hover:underline underline-offset-4 transition-all">
                            Ver preparação e diagrama
                          </span>
                          <span className="w-8 h-8 rounded-full border border-blush/50 bg-blush/15 text-blush flex items-center justify-center group-hover:bg-blush group-hover:text-olive group-hover:border-blush transition-colors">
                            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
