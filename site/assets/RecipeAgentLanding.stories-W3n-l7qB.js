import{R as r}from"./RecipeAgentLanding-Pw-hOQVY.js";import"./iframe-DqysyKgU.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-BYiDQyBQ.js";import"./landing-layout-V68XOO0p.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-D_4E6Dbo.js";import"./useRender-CVeT4MAM.js";import"./useRenderElement-BwAc4f20.js";import"./separator-DDVq8JNf.js";import"./Separator-tm-Yl7pL.js";import"./button-BMuN7qpz.js";import"./indicator-C-GeCCep.js";import"./Button-CCcbkp62.js";import"./useButton-CVLyGkpJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Ctem3BXr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C33TzOET.js";import"./createLucideIcon-BmqEkrRq.js";import"./plus-DP3Fa_iO.js";import"./search-Dn-Wsg-m.js";const{expect:t,fn:o,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__,b={title:"Modules/AI Assistant/Recipe agent landing",component:r,parameters:{layout:"fullscreen"},args:{onCreate:o(),onModify:o()}},a={play:async({canvasElement:c,args:n})=>{const e=l(c);await t(e.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await t(e.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await t(e.queryByText(/early access/i)).toBeNull(),await i.click(e.getByRole("button",{name:"New recipe"})),await t(n.onCreate).toHaveBeenCalled(),await i.click(e.getByRole("button",{name:"Modify recipe"})),await t(n.onModify).toHaveBeenCalled()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
