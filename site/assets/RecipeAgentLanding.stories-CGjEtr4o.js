import{R as r}from"./RecipeAgentLanding-CygC5Bpe.js";import"./iframe-BaLKXTVZ.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-1QZ8CRX8.js";import"./landing-layout-DZ4a7hiZ.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-CHfDYyqs.js";import"./useRender-o7cvgOlP.js";import"./useRenderElement-DAEH321m.js";import"./separator-4bzqMlEi.js";import"./Separator-C9XVVmgE.js";import"./button-CKUcQAu4.js";import"./indicator-CkJmPYlM.js";import"./Button-B4fDcdFw.js";import"./useButton-4nJwHHGe.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-C6mWaHgt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-iJ-0sdHe.js";import"./createLucideIcon-DNtxnA9F.js";import"./plus-BiwOUGvt.js";import"./search-b6pa4NjM.js";const{expect:t,fn:o,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__,b={title:"Modules/AI Assistant/Recipe agent landing",component:r,parameters:{layout:"fullscreen"},args:{onCreate:o(),onModify:o()}},a={play:async({canvasElement:c,args:n})=>{const e=l(c);await t(e.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await t(e.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await t(e.queryByText(/early access/i)).toBeNull(),await i.click(e.getByRole("button",{name:"New recipe"})),await t(n.onCreate).toHaveBeenCalled(),await i.click(e.getByRole("button",{name:"Modify recipe"})),await t(n.onModify).toHaveBeenCalled()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
