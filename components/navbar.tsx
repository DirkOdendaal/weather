import React, { FC } from "react";
import {
  Navbar as HeroUiNavbar,
  NavbarBrand,
  NavbarContent,
  Button,
  Popover,
  PopoverTrigger,
  PopoverContent,
  Select,
  SelectItem,
  Switch,
} from "@heroui/react";
import { Icon } from "@iconify/react";
import ThemeSwitch from "./theme-switch";
import WeatherIcon from "./weather-icon";
import LocationSearch from "./location-search";
import { useAppContext } from "@/context-providers/application-provider";
import { LanguageCodes } from "@/enums/languages-codes";
import { Units } from "@/enums/unit";
import { WeatherCondition } from "@/enums/weather-condition";

const Navbar: FC = () => {
  const { languageConfig, changeLanguage, changeUnitSystem, unit } = useAppContext();

  return (
    <HeroUiNavbar isBordered maxWidth="xl">
      <NavbarBrand>
        <WeatherIcon className="mr-2 size-8" condition={WeatherCondition.PartlyCloudy} isNight={false} />
        <p className="text-lg font-extrabold tracking-tight text-inherit">{languageConfig.displayTexts.title}</p>
      </NavbarBrand>

      <NavbarContent className="flex w-full gap-2" justify="center">
        <div className="flex w-full items-center gap-2 lg:justify-end">
          <LocationSearch />
        </div>
        <Popover>
          <PopoverTrigger>
            <Button isIconOnly color="primary">
              <Icon icon="lucide:settings" width={18} />
            </Button>
          </PopoverTrigger>
          <PopoverContent aria-label="Static Actions" className="w-[360px]">
            <div className="flex w-full items-center gap-2 justify-between p-2">
              <span className="text-sm font-medium">{languageConfig.displayTexts.toggleDarkMode}</span>
              <ThemeSwitch />
            </div>
            <div className="flex w-full items-center gap-2 justify-between p-2">
              <span className="text-sm font-medium">{languageConfig.displayTexts.languageLabel}</span>
              <Select
                aria-label="Language Select"
                className="w-[120px]"
                selectedKeys={[languageConfig.languageCode]}
                size="sm"
                value={languageConfig.languageName}
                onChange={(event) => {
                  const selectedLanguage = event.target.value as LanguageCodes;

                  changeLanguage(selectedLanguage);
                }}
              >
                {languageConfig.languageOptions.map((option) => (
                  <SelectItem key={option.value}>{option.label}</SelectItem>
                ))}
              </Select>
            </div>
            <div className="flex w-full item-center gap-2 justify-between p-2">
              <span className="text-sm font-medium">{languageConfig.displayTexts.imperial}</span>
              <Switch
                isSelected={unit === Units.Imperial}
                onChange={(e) => {
                  changeUnitSystem(e.target.checked ? Units.Imperial : Units.Metric);
                }}
              />
            </div>
          </PopoverContent>
        </Popover>
      </NavbarContent>
    </HeroUiNavbar>
  );
};

export default Navbar;
