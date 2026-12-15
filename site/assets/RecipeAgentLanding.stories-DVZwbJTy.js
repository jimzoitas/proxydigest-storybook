import{R as r}from"./RecipeAgentLanding-DFy0_dKP.js";import"./iframe-DQpqE2pS.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-CWCZ0ZyR.js";import"./landing-layout-CdFiUhOc.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-Dh7cxj-o.js";import"./useRender-DrB68xjM.js";import"./useRenderElement-HJJlASpx.js";import"./separator-BUzqIMlQ.js";import"./Separator-C_b4B6Fg.js";import"./button-CLdYKKCM.js";import"./indicator-BJBw6UcX.js";import"./Button-C0cnLiXy.js";import"./useButton-Cp-qhn6C.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D-e6sDfw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CBVNzx4Y.js";import"./createLucideIcon-DDxnNHRJ.js";import"./plus-C_L_PiAM.js";import"./search-DPEConXs.js";const{expect:t,fn:o,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__,b={title:"Modules/AI Assistant/Recipe agent landing",component:r,parameters:{layout:"fullscreen"},args:{onCreate:o(),onModify:o()}},a={play:async({canvasElement:c,args:n})=>{const e=l(c);await t(e.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await t(e.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await t(e.queryByText(/early access/i)).toBeNull(),await i.click(e.getByRole("button",{name:"New recipe"})),await t(n.onCreate).toHaveBeenCalled(),await i.click(e.getByRole("button",{name:"Modify recipe"})),await t(n.onModify).toHaveBeenCalled()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
