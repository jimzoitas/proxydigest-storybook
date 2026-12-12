import{R as r}from"./RecipeAgentLanding-D2UHp53w.js";import"./iframe-BPGouvLw.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-BoQzvRFO.js";import"./landing-layout-DvIP6nGs.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-BgJFQhbe.js";import"./useRender-u_enCu_s.js";import"./useRenderElement-BbhTPWob.js";import"./separator-CdfHozTa.js";import"./Separator-DGl5JKVh.js";import"./button-ilC99hon.js";import"./indicator-DU3BkvYz.js";import"./Button-75kCqhTq.js";import"./useButton-BcBEsQqy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dx9FNnYd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CyMFB_H_.js";import"./createLucideIcon-CHu2mqGg.js";import"./plus-t_AUJ78U.js";import"./search-DFrE2ZGk.js";const{expect:t,fn:o,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__,b={title:"Modules/AI Assistant/Recipe agent landing",component:r,parameters:{layout:"fullscreen"},args:{onCreate:o(),onModify:o()}},a={play:async({canvasElement:c,args:n})=>{const e=l(c);await t(e.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await t(e.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await t(e.queryByText(/early access/i)).toBeNull(),await i.click(e.getByRole("button",{name:"New recipe"})),await t(n.onCreate).toHaveBeenCalled(),await i.click(e.getByRole("button",{name:"Modify recipe"})),await t(n.onModify).toHaveBeenCalled()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
