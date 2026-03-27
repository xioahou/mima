type Theme = "light" | "dark";
const theme = ref<Theme>("light");
export function useTheme() {
  const setTheme = (val: Theme) => {
    theme.value = val;
    document.documentElement.setAttribute("data-theme", val);
    localStorage.setItem("theme", val);
  };
  const toggleTheme = () => {
    setTheme(theme.value === "dark" ? "light" : "dark");
  };
  onMounted(() => {
    console.log(1111);

    const savedTheme = localStorage.getItem("theme") as Theme | null;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  });
  return {
    theme,
    setTheme,
    toggleTheme,
  };
}
