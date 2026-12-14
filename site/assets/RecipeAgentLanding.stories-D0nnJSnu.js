import{R as r}from"./RecipeAgentLanding-2tehwNay.js";import"./iframe-91xs5pTf.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-DbX1A_Ik.js";import"./landing-layout-B2h6Sb6p.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-CypFZSZ1.js";import"./useRender-k9Ws8iiY.js";import"./useRenderElement-DMF2Q5C4.js";import"./separator-CsbXDb7U.js";import"./Separator-B6-MOwZc.js";import"./button-ve874Psk.js";import"./indicator-D5oZYmno.js";import"./Button-DQYF0Gbz.js";import"./useButton-6k004Mdy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BdUlsmI7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BICq4pjn.js";import"./createLucideIcon-D4aq0Afk.js";import"./plus-C_LfjEHi.js";import"./search-DKdqAu1B.js";const{expect:t,fn:o,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__,b={title:"Modules/AI Assistant/Recipe agent landing",component:r,parameters:{layout:"fullscreen"},args:{onCreate:o(),onModify:o()}},a={play:async({canvasElement:c,args:n})=>{const e=l(c);await t(e.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await t(e.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await t(e.queryByText(/early access/i)).toBeNull(),await i.click(e.getByRole("button",{name:"New recipe"})),await t(n.onCreate).toHaveBeenCalled(),await i.click(e.getByRole("button",{name:"Modify recipe"})),await t(n.onModify).toHaveBeenCalled()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
