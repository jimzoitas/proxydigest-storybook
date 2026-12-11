import{R as r}from"./RecipeAgentLanding-CYX063Gb.js";import"./iframe-D4Z_QVOC.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-CLbHrTEI.js";import"./landing-layout-ClWh3_-q.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-BxCMOxdt.js";import"./useRender-DYCvlQVo.js";import"./useRenderElement-DVXTYfHt.js";import"./separator-50r3oYnT.js";import"./Separator-CXMd6m6v.js";import"./button-DkY1fah2.js";import"./indicator-CAk6thZy.js";import"./Button-DyJI_Esu.js";import"./useButton-DoVOswW6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-ad5M-GzO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BnfVTYp5.js";import"./createLucideIcon-0muDr7jN.js";import"./plus-B0b0NW2_.js";import"./search-DD13nPyj.js";const{expect:t,fn:o,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__,b={title:"Modules/AI Assistant/Recipe agent landing",component:r,parameters:{layout:"fullscreen"},args:{onCreate:o(),onModify:o()}},a={play:async({canvasElement:c,args:n})=>{const e=l(c);await t(e.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await t(e.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await t(e.queryByText(/early access/i)).toBeNull(),await i.click(e.getByRole("button",{name:"New recipe"})),await t(n.onCreate).toHaveBeenCalled(),await i.click(e.getByRole("button",{name:"Modify recipe"})),await t(n.onModify).toHaveBeenCalled()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
