import{R as r}from"./RecipeAgentLanding-CaMWA6gg.js";import"./iframe-DjqVkIGm.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-D6bxPkzf.js";import"./landing-layout-Db80A5hx.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-B1oF154B.js";import"./useRender-BscGWCka.js";import"./useRenderElement-U_wjagRk.js";import"./separator-CVqQJD-V.js";import"./Separator-BGzTkCyy.js";import"./button-Sz4JC6ae.js";import"./indicator-C7-uf1co.js";import"./Button-Defi7ezp.js";import"./useButton-4NjYlnvQ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DeabOPtx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DOjtDl9A.js";import"./createLucideIcon-DKsQdsZT.js";import"./plus-DvjlXPFZ.js";import"./search-DeZT55qD.js";const{expect:t,fn:o,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__,b={title:"Modules/AI Assistant/Recipe agent landing",component:r,parameters:{layout:"fullscreen"},args:{onCreate:o(),onModify:o()}},a={play:async({canvasElement:c,args:n})=>{const e=l(c);await t(e.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await t(e.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await t(e.queryByText(/early access/i)).toBeNull(),await i.click(e.getByRole("button",{name:"New recipe"})),await t(n.onCreate).toHaveBeenCalled(),await i.click(e.getByRole("button",{name:"Modify recipe"})),await t(n.onModify).toHaveBeenCalled()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
