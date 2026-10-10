import type { SkillGroup, SkillItem } from "./types";

const skillItems = (items: Array<[string, string]>): SkillItem[] => items.map(([name, iconName]) => ({ name, iconName }));

export const skills: SkillGroup[] = [
  { category: "Mobile", items: skillItems([["Flutter","flutter"],["Responsive UI","smartphone"],["Adaptive UI","panels"]]) },
  { category: "Languages", items: skillItems([["Dart","dart"],["Python","python"],["C++","cplusplus"],["Java","java"],["TypeScript","typescript"],["SQL","database"]]) },
  { category: "State Management", items: skillItems([["BLoC","bloc"],["Cubit","cubit"],["Provider","provider"],["GetX","getx"]]) },
  { category: "Architecture", items: skillItems([["Clean Architecture","layers"],["SOLID","blocks"],["MVVM","workflow"],["Dependency Injection","gitbranch"]]) },
  { category: "Backend & APIs", items: skillItems([["REST APIs","api"],["Dio","dio"],["JWT","key"],["OAuth","shield"],["Google Sign-In","google"]]) },
  { category: "Firebase", items: skillItems([["Authentication","firebase"],["Firestore","firebase"],["Messaging","message"],["Crashlytics","activity"]]) },
  { category: "Storage", items: skillItems([["SharedPreferences","storage"],["Secure Storage","lock"],["Hive","hive"],["Supabase","supabase"]]) },
  { category: "Tools", items: skillItems([["Git","git"],["GitHub","github"],["GitHub Actions","githubactions"],["Postman","postman"],["VS Code","vscode"],["Cursor","cursor"],["Android Studio","androidstudio"],["Jira","jira"],["Slack","slack"]]) },
  { category: "Localization", items: skillItems([["Arabic/English","languages"],["RTL/LTR","arrowleft-right"],["Material Design","material"],["Dark Mode","moon"]]) },
  { category: "Design", items: skillItems([["Figma","figma"],["Responsive UI","smartphone"],["Animations","sparkles"],["Stitch","stitch"]]) },
];
