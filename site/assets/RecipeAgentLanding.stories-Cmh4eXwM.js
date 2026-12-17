import{R as p}from"./RecipeAgentLanding-CU8sr9q-.js";import"./iframe-BcOYpcWY.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-CGgwn7Px.js";import"./landing-layout-DrmfOOra.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-BvWowrK1.js";import"./tooltip-B2FY7A_v.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-C9aMKk2c.js";import"./ReactStore-Csl9-1MM.js";import"./index-BwTSj64y.js";import"./index-BWR1lI4J.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dvg5ymzG.js";import"./useIsoLayoutEffect-BZQ-c3vJ.js";import"./useRenderElement-DyMwniRW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Bnar46uV.js";import"./with-selector-BZvk9BQk.js";import"./FloatingRootStore-Dd55KYar.js";import"./useOpenChangeComplete-CGuSsvzL.js";import"./useAnimationFrame-2IxUcZnP.js";import"./useOnMount-DkTDPH5D.js";import"./useTimeout-8I7vJMK6.js";import"./useTransitionStatus-BWwT8Lu0.js";import"./store-CUQHF11P.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CP3rzHTb.js";import"./useBaseUiId-DGXb0Vn4.js";import"./safePolygon-ChhNc8au.js";import"./useFocus-BPCOkfeE.js";import"./usePopupHandleStore-B9fPA1iS.js";import"./FloatingPortalLite-Bn3bjLaF.js";import"./usePositioner-CabYmxpa.js";import"./DirectionContext-DZu-9df0.js";import"./useRender-B_pNanPG.js";import"./separator-CHnoSmeF.js";import"./Separator-CoT5FvGo.js";import"./button-Zkd6m1Se.js";import"./indicator-CS4cdNbV.js";import"./Button-DGZVPaVi.js";import"./useButton-3Uf1TgzP.js";import"./loader-circle-BfifObJd.js";import"./createLucideIcon-oqhuIa7W.js";import"./plus-DcekrBpH.js";import"./search-j5xeUIDf.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const ct=["FormulationAndAgentic"];export{o as FormulationAndAgentic,ct as __namedExportsOrder,mt as default};
