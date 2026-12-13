import{R as r}from"./RecipeAgentLanding-Doq743Xo.js";import"./iframe-BQpxr49o.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-2aI_4D4F.js";import"./landing-layout-54SBvxc0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-CGbNjyDb.js";import"./useRender-DaK0umcY.js";import"./useRenderElement-CR1FRuun.js";import"./separator-BGRr2W3q.js";import"./Separator-DVRBc68Z.js";import"./button-Tt5ICjXF.js";import"./indicator-Dy8PNUXb.js";import"./Button-smn9SN6-.js";import"./useButton-BrlNOgvD.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DbnHXNhx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C0br9lgo.js";import"./createLucideIcon-D7Q7P5ft.js";import"./plus-8zEpS6Tv.js";import"./search-_ryklFHH.js";const{expect:t,fn:o,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__,b={title:"Modules/AI Assistant/Recipe agent landing",component:r,parameters:{layout:"fullscreen"},args:{onCreate:o(),onModify:o()}},a={play:async({canvasElement:c,args:n})=>{const e=l(c);await t(e.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await t(e.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await t(e.queryByText(/early access/i)).toBeNull(),await i.click(e.getByRole("button",{name:"New recipe"})),await t(n.onCreate).toHaveBeenCalled(),await i.click(e.getByRole("button",{name:"Modify recipe"})),await t(n.onModify).toHaveBeenCalled()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
