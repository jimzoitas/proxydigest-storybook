import{R as r}from"./RecipeAgentLanding-CiuvOao6.js";import"./iframe-BIKLhLkC.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-DBwEYLZU.js";import"./landing-layout-DFicSvMM.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-ByjChltx.js";import"./useRender-CWfdabCu.js";import"./useRenderElement-C1kOFS18.js";import"./separator-jfpAlJml.js";import"./Separator-B2Dz0mmu.js";import"./button-CMUwD63I.js";import"./indicator-BXweM3LQ.js";import"./Button-CVhNIkcr.js";import"./useButton-DPGyGbSf.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BfyPM4y3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DBTtxO6e.js";import"./createLucideIcon-S--tn2u3.js";import"./plus-JuOMrAch.js";import"./search-BtQOxgnF.js";const{expect:t,fn:o,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__,b={title:"Modules/AI Assistant/Recipe agent landing",component:r,parameters:{layout:"fullscreen"},args:{onCreate:o(),onModify:o()}},a={play:async({canvasElement:c,args:n})=>{const e=l(c);await t(e.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await t(e.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await t(e.queryByText(/early access/i)).toBeNull(),await i.click(e.getByRole("button",{name:"New recipe"})),await t(n.onCreate).toHaveBeenCalled(),await i.click(e.getByRole("button",{name:"Modify recipe"})),await t(n.onModify).toHaveBeenCalled()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
