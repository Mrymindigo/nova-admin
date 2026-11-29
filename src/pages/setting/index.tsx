import { LuMoon, LuSun } from 'react-icons/lu';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { setLanguage, setMode } from '../../redux/settingsSlice';
import { DarkLightMode } from '../../types/Enums/DarkLightMode';
import { Language } from '../../types/Enums/Language';
import { useTranslation } from '../../utils/services/useTranslation';
import { Wrapper, Title, Card, SectionTitle, Hint, Options, OptionButton } from './Style';

const themeOptions = [
  { value: DarkLightMode.Light, labelKey: 'lightMode', icon: <LuSun aria-hidden="true" /> },
  { value: DarkLightMode.Dark, labelKey: 'darkMode', icon: <LuMoon aria-hidden="true" /> },
] as const;

const languageOptions = [Language.Fa, Language.En];

const SettingPage = () => {
  const { t, language } = useTranslation();
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.settings.mode);

  return (
    <Wrapper>
      <Title>{t.settings.title}</Title>

      <Card aria-labelledby="appearance-title">
        <SectionTitle id="appearance-title">{t.settings.appearanceTitle}</SectionTitle>
        <Hint>{t.settings.appearanceHint}</Hint>
        <Options>
          {themeOptions.map((option) => (
            <OptionButton
              key={option.value}
              type="button"
              $active={mode === option.value}
              aria-pressed={mode === option.value}
              onClick={() => dispatch(setMode(option.value))}
            >
              {option.icon}
              {t.settings[option.labelKey]}
            </OptionButton>
          ))}
        </Options>
      </Card>

      <Card aria-labelledby="language-title">
        <SectionTitle id="language-title">{t.settings.languageTitle}</SectionTitle>
        <Hint>{t.settings.languageHint}</Hint>
        <Options>
          {languageOptions.map((option) => (
            <OptionButton
              key={option}
              type="button"
              $active={language === option}
              aria-pressed={language === option}
              lang={option}
              onClick={() => dispatch(setLanguage(option))}
            >
              {t.settings.languageFull[option]}
            </OptionButton>
          ))}
        </Options>
      </Card>
    </Wrapper>
  );
};

export default SettingPage;