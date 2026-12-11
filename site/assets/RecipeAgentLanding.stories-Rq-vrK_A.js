import{R as r}from"./RecipeAgentLanding-B0OaWsL_.js";import"./iframe-XsTk5F-n.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-CP_I0BCA.js";import"./landing-layout-BKyYVy29.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-mVS9Tjr6.js";import"./useRender-D7VMPl2X.js";import"./useRenderElement-BGum_07c.js";import"./separator-DkKm4e5d.js";import"./Separator-CXonJEre.js";import"./button-DC-Fzxtc.js";import"./indicator-ClBpgRyA.js";import"./Button-D8a-_KUM.js";import"./useButton-BcCgx7BY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CirTU0n9.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CB1YlFGL.js";import"./createLucideIcon-D1NMEdAH.js";import"./plus-DsTcxWHN.js";import"./search-CxXpwkJf.js";const{expect:t,fn:o,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__,b={title:"Modules/AI Assistant/Recipe agent landing",component:r,parameters:{layout:"fullscreen"},args:{onCreate:o(),onModify:o()}},a={play:async({canvasElement:c,args:n})=>{const e=l(c);await t(e.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await t(e.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await t(e.queryByText(/early access/i)).toBeNull(),await i.click(e.getByRole("button",{name:"New recipe"})),await t(n.onCreate).toHaveBeenCalled(),await i.click(e.getByRole("button",{name:"Modify recipe"})),await t(n.onModify).toHaveBeenCalled()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", {
      level: 1
    })).toHaveTextContent("Welcome!");
    await expect(canvas.getByRole("heading", {
      level: 1
    }).closest("[data-action-spacing=compact]")).not.toBeNull();
    await expect(canvas.queryByText(/early access/i)).toBeNull();
    await userEvent.click(canvas.getByRole("button", {
      name: "New recipe"
    }));
    await expect(args.onCreate).toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("button", {
      name: "Modify recipe"
    }));
    await expect(args.onModify).toHaveBeenCalled();
  }
}`,...a.parameters?.docs?.source}}};const k=["FormulationAndAgentic"];export{a as FormulationAndAgentic,k as __namedExportsOrder,b as default};
