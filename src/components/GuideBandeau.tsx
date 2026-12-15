import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';
import { GUIDE } from '../data/guidePayant';

/* Bandeau court du guide payant, en HAUT des pages qui reçoivent du trafic
   Google (articles, documents utiles, checklist). L'encart complet
   (GuideCta) reste en fin de page ; la plupart des visiteurs repartent
   avant d'y arriver. Le suffixe « #haut » dans `from` permet de mesurer
   les ventes venues de ce bandeau. */
export function GuideBandeau({ page }: { page: string }) {
  return (
    <Link
      to={`${GUIDE.path}?from=${encodeURIComponent(`${page}#haut`)}`}
      className="flex items-center gap-3 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm hover:bg-indigo-100 transition-colors print:hidden"
    >
      <BookOpen className="w-5 h-5 text-indigo-600 shrink-0" />
      <span className="flex-1 text-slate-700">
        <strong className="text-slate-900">Tout le dossier TAECHIR en un PDF</strong> : catégories, pièces, ANAPEC,
        apostille, cas pratiques et modèles de lettres. {GUIDE.nom}, {GUIDE.pages} pages, {GUIDE.prixAffiche}.
      </span>
      <ArrowRight className="w-4 h-4 text-indigo-600 shrink-0" />
    </Link>
  );
}
