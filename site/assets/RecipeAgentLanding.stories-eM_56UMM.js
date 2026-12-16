import{R as p}from"./RecipeAgentLanding-ByQcnY_s.js";import"./iframe-DjsGA563.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-Dc5vSiaZ.js";import"./landing-layout-CITite1I.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-DfWDV7w7.js";import"./tooltip--ia1LwnA.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DEV1e4xh.js";import"./ReactStore-BxmY4qQb.js";import"./index-BfQ_kvhK.js";import"./index-DXwroJVp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-ClmrBGL2.js";import"./useIsoLayoutEffect-Bw1BmBn_.js";import"./useRenderElement-CdVmce1l.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-smNzADwW.js";import"./with-selector-DC61pNhE.js";import"./FloatingRootStore-BH8tezP-.js";import"./useOpenChangeComplete-BcRulpTu.js";import"./useAnimationFrame-DvfagH1N.js";import"./useOnMount-C-5MPYQ6.js";import"./useTimeout-DK4S4qgE.js";import"./useTransitionStatus-VcGj0kkd.js";import"./store-CXPUS8cP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bf0fLaIa.js";import"./useBaseUiId-B-ujyHsJ.js";import"./safePolygon-CO9FMkzk.js";import"./useFocus-CL9ISaKA.js";import"./usePopupHandleStore-CwwDrsgO.js";import"./FloatingPortalLite-DC2eQ8Nh.js";import"./usePositioner-DIqv0QMo.js";import"./DirectionContext-BErQ_L8M.js";import"./useRender-IyT20ebX.js";import"./separator-CXWtLdKH.js";import"./Separator-Xt54AKO3.js";import"./button-DYGzYgI9.js";import"./indicator-DyPkPTgN.js";import"./Button-L2rSOt-M.js";import"./useButton-BT7KrKch.js";import"./loader-circle-DHnbHyvS.js";import"./createLucideIcon-Z8D7NMCU.js";import"./plus-DCuhmNOe.js";import"./search-bdumloLd.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
