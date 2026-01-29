interface LanguageButtonProps {
  language: string;
  onClick: () => void;
}

export default function LanguageButton({language, onClick}: LanguageButtonProps) {
  return (
      <button onClick={onClick} style={{margin: '5px', padding: '10px'}}>
        Cambiar Idioma {language}
      </button>
  );
};
