import{R as r}from"./RecipeAgentLanding-BmZ0Do3m.js";import"./iframe-zfeMCeQO.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-u_CTluFY.js";import"./landing-layout-DI0lhTcX.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-W4_eVZKU.js";import"./useRender-DSUT71JG.js";import"./useRenderElement-B6WIWWUA.js";import"./separator-Cmun9Ckd.js";import"./Separator-B4qHLYrg.js";import"./button-BV_BQx7-.js";import"./indicator-DXhMBGFZ.js";import"./Button-Ds7GrcJ-.js";import"./useButton-CaWK90hu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-lsIT1VoJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DIB4jhkl.js";import"./createLucideIcon-LTe-CWuo.js";import"./plus-cVCj9eo4.js";import"./search-CK5ldW_3.js";const{expect:t,fn:o,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__,b={title:"Modules/AI Assistant/Recipe agent landing",component:r,parameters:{layout:"fullscreen"},args:{onCreate:o(),onModify:o()}},a={play:async({canvasElement:c,args:n})=>{const e=l(c);await t(e.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await t(e.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await t(e.queryByText(/early access/i)).toBeNull(),await i.click(e.getByRole("button",{name:"New recipe"})),await t(n.onCreate).toHaveBeenCalled(),await i.click(e.getByRole("button",{name:"Modify recipe"})),await t(n.onModify).toHaveBeenCalled()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
