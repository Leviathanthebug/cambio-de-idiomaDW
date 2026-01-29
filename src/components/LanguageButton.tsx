import 'bootstrap/dist/css/bootstrap.min.css';

interface LanguageButtonProps {
  language: string;
  onClick: () => void;
  className?: string;
}

export default function LanguageButton({ language, onClick, className }: LanguageButtonProps) {
  return (
    <button onClick={onClick} className={className}>
      Cambiar Idioma {language}
    </button>
  );
}