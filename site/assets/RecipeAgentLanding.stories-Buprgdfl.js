import{R as r}from"./RecipeAgentLanding-Dx-GrrJ_.js";import"./iframe-EhZ2EXND.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-Ma9IPgW6.js";import"./landing-layout-uNNFiB3E.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-C5x7o0J_.js";import"./useRender-Cbky6-8l.js";import"./useRenderElement-C2ZhU_H_.js";import"./separator-gfXLqPyI.js";import"./Separator-JMAOTbjq.js";import"./button-BXA1qEC9.js";import"./indicator-DCx5w0fK.js";import"./Button-Dou3fiEi.js";import"./useButton-Byj8YCa6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D2stK-Tz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C32Z0NM7.js";import"./createLucideIcon-BnKsvRgh.js";import"./plus-CJfz-hQT.js";import"./search-BAzh9K2J.js";const{expect:t,fn:o,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__,b={title:"Modules/AI Assistant/Recipe agent landing",component:r,parameters:{layout:"fullscreen"},args:{onCreate:o(),onModify:o()}},a={play:async({canvasElement:c,args:n})=>{const e=l(c);await t(e.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await t(e.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await t(e.queryByText(/early access/i)).toBeNull(),await i.click(e.getByRole("button",{name:"New recipe"})),await t(n.onCreate).toHaveBeenCalled(),await i.click(e.getByRole("button",{name:"Modify recipe"})),await t(n.onModify).toHaveBeenCalled()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
