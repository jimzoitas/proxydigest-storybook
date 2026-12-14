import{R as r}from"./RecipeAgentLanding-BP35nork.js";import"./iframe-Cp_sHRq3.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-bJ8zCvy9.js";import"./landing-layout-DCo9yScE.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-DD4LQ14b.js";import"./useRender-DTSzhKjJ.js";import"./useRenderElement-BLf1H7vI.js";import"./separator-DJ5cl3sh.js";import"./Separator-D12HHU-m.js";import"./button-h1w3e3I-.js";import"./indicator-CAjBtBRZ.js";import"./Button-ByVFBI5d.js";import"./useButton-BJyDTRDn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BrSAgmqV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CWXd41I_.js";import"./createLucideIcon-DLHfsfLR.js";import"./plus-B5cNYeY_.js";import"./search-DPipLT9i.js";const{expect:t,fn:o,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__,b={title:"Modules/AI Assistant/Recipe agent landing",component:r,parameters:{layout:"fullscreen"},args:{onCreate:o(),onModify:o()}},a={play:async({canvasElement:c,args:n})=>{const e=l(c);await t(e.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await t(e.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await t(e.queryByText(/early access/i)).toBeNull(),await i.click(e.getByRole("button",{name:"New recipe"})),await t(n.onCreate).toHaveBeenCalled(),await i.click(e.getByRole("button",{name:"Modify recipe"})),await t(n.onModify).toHaveBeenCalled()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
