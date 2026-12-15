import{R as r}from"./RecipeAgentLanding-i58_kLmk.js";import"./iframe-CABWBNJJ.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-C9Jk6SVR.js";import"./landing-layout-D4kqNMi8.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-DOS6yOtF.js";import"./useRender-DJrrL-5Q.js";import"./useRenderElement-B4OUdIAd.js";import"./separator-BjtOynlV.js";import"./Separator-BqHKRBAn.js";import"./button-1dmM_Mvc.js";import"./indicator-DGL-Evkv.js";import"./Button-CypmfD5F.js";import"./useButton-Cb1o8_Us.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-dXb7s1qA.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BuUaE-Oh.js";import"./createLucideIcon-nHkx2WRH.js";import"./plus-Cx18L84r.js";import"./search-CejUWZLN.js";const{expect:t,fn:o,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__,b={title:"Modules/AI Assistant/Recipe agent landing",component:r,parameters:{layout:"fullscreen"},args:{onCreate:o(),onModify:o()}},a={play:async({canvasElement:c,args:n})=>{const e=l(c);await t(e.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await t(e.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await t(e.queryByText(/early access/i)).toBeNull(),await i.click(e.getByRole("button",{name:"New recipe"})),await t(n.onCreate).toHaveBeenCalled(),await i.click(e.getByRole("button",{name:"Modify recipe"})),await t(n.onModify).toHaveBeenCalled()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
