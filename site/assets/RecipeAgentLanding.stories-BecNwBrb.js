import{R as p}from"./RecipeAgentLanding-CUNypvoT.js";import"./iframe--tQF9L0Q.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-R5E1Yrpi.js";import"./landing-layout-DW2tUgy_.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-VvUyHNwI.js";import"./tooltip-QxV9ci-c.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CaKY2so7.js";import"./ReactStore-DTLGyVN7.js";import"./index-DtGGPHrH.js";import"./index-DJPCl39Z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-WXlEnI3Y.js";import"./useIsoLayoutEffect-CECrRE43.js";import"./useRenderElement-DoyzuBCm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BabQ5pPe.js";import"./with-selector-D8DC32LS.js";import"./FloatingRootStore-B7dpRLTW.js";import"./useOpenChangeComplete-DdfLAuKw.js";import"./useAnimationFrame-DUdnO0Ie.js";import"./useOnMount-cEvhoCqE.js";import"./useTimeout-BVc6vdA_.js";import"./useTransitionStatus-B48Rk3-o.js";import"./store-D2E6d0Z0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BtZ-J0NF.js";import"./useBaseUiId-k_fz_SQe.js";import"./safePolygon-BEMCFqYs.js";import"./useFocus-8NhVPH34.js";import"./usePopupHandleStore-CPkV9M5j.js";import"./FloatingPortalLite-N2EMdS9x.js";import"./usePositioner-CBe7j8oy.js";import"./DirectionContext-xm8TjQ1k.js";import"./useRender-D4ymGN2Y.js";import"./separator-RvTaYBXr.js";import"./Separator-CQuGBokC.js";import"./button-DEnWqN-8.js";import"./indicator-BC_a2Ntk.js";import"./Button-DaUgu42T.js";import"./useButton-CfoydsCM.js";import"./loader-circle-CAsEVwO2.js";import"./createLucideIcon-uVY4LbOK.js";import"./plus-BAxrHtl0.js";import"./search-B2OhFs8l.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
