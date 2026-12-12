import{R as r}from"./RecipeAgentLanding-p_6ZLLGa.js";import"./iframe-C0FoCR23.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-C0DSir4d.js";import"./landing-layout-D9Qui6z2.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-BmgRrjbg.js";import"./useRender-CHekLByJ.js";import"./useRenderElement-LdMBvxG8.js";import"./separator-DqYLsdE0.js";import"./Separator-Cup4E402.js";import"./button-CQN4k63E.js";import"./indicator-BrdNjjeE.js";import"./Button-CB3pVdVx.js";import"./useButton-B8ldOkwA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-9Cz8U2Jd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B7E07ZtJ.js";import"./createLucideIcon-BP6UKf71.js";import"./plus-DLVmCXkZ.js";import"./search-DxCY78fT.js";const{expect:t,fn:o,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__,b={title:"Modules/AI Assistant/Recipe agent landing",component:r,parameters:{layout:"fullscreen"},args:{onCreate:o(),onModify:o()}},a={play:async({canvasElement:c,args:n})=>{const e=l(c);await t(e.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await t(e.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await t(e.queryByText(/early access/i)).toBeNull(),await i.click(e.getByRole("button",{name:"New recipe"})),await t(n.onCreate).toHaveBeenCalled(),await i.click(e.getByRole("button",{name:"Modify recipe"})),await t(n.onModify).toHaveBeenCalled()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
