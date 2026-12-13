import{R as r}from"./RecipeAgentLanding-Bj33VB0e.js";import"./iframe-DSBlVsdd.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-Bo-dQeTM.js";import"./landing-layout-BcKrQwB4.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-CuV0N1CP.js";import"./useRender-C8VoL5ca.js";import"./useRenderElement-DaemTGC-.js";import"./separator-CmwVzqT8.js";import"./Separator-SsVmlmaM.js";import"./button-B-UGUMN_.js";import"./indicator-D40yV8rX.js";import"./Button-DhKp58Qp.js";import"./useButton-bywwXgLg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-N2O5Q6ma.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Brl3NgQ3.js";import"./createLucideIcon-3LlaHaDx.js";import"./plus-Bd8ILkHE.js";import"./search-G1O3sK6a.js";const{expect:t,fn:o,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__,b={title:"Modules/AI Assistant/Recipe agent landing",component:r,parameters:{layout:"fullscreen"},args:{onCreate:o(),onModify:o()}},a={play:async({canvasElement:c,args:n})=>{const e=l(c);await t(e.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await t(e.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await t(e.queryByText(/early access/i)).toBeNull(),await i.click(e.getByRole("button",{name:"New recipe"})),await t(n.onCreate).toHaveBeenCalled(),await i.click(e.getByRole("button",{name:"Modify recipe"})),await t(n.onModify).toHaveBeenCalled()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
