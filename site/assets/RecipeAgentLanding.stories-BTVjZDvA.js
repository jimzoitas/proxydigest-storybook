import{R as p}from"./RecipeAgentLanding-BFw3MNnU.js";import"./iframe-CI-6tmy7.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-DPA1bqGU.js";import"./landing-layout-C2dRey2q.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-kSH68pQr.js";import"./tooltip-CIxrSgxm.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DHdgLXGa.js";import"./ReactStore-DDVyN-JX.js";import"./index-7tBPZH1H.js";import"./index-B4vMJvND.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-P3LH08wZ.js";import"./useIsoLayoutEffect-BTtlGmcF.js";import"./useRenderElement-D4bmD4Hq.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DAcWubJc.js";import"./with-selector-CH0h2pxX.js";import"./FloatingRootStore-mCdpocp5.js";import"./useOpenChangeComplete--1Kg_pCc.js";import"./useAnimationFrame-Dkh5Ktl4.js";import"./useOnMount-8F79bJUE.js";import"./useTimeout-BOmxoF2O.js";import"./useTransitionStatus-Dy8URyuQ.js";import"./store-CcNt2RWb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DEe__0RY.js";import"./useBaseUiId-JGpKzFHW.js";import"./safePolygon-CcZxyb1J.js";import"./useFocus-B65kpVap.js";import"./usePopupHandleStore-BZ-UbESq.js";import"./FloatingPortalLite-C7F7w10G.js";import"./usePositioner-DgWxjseL.js";import"./DirectionContext-B1Q7bkIg.js";import"./useRender-DmLkHsaM.js";import"./separator-wz8yNpjg.js";import"./Separator-BOT2G3D6.js";import"./button-CMatl48S.js";import"./loader-circle-BTNoHK_Z.js";import"./createLucideIcon-BfWibGJW.js";import"./sparkle-DUaITVhZ.js";import"./plus-BDBtHtgP.js";import"./sparkles-BrEJZtnU.js";import"./indicator-DJUJmpVk.js";import"./Button-CnYsQWay.js";import"./useButton-Ryu_4Gie.js";import"./search-Brny-Xql.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,lt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const st=["FormulationAndAgentic"];export{o as FormulationAndAgentic,st as __namedExportsOrder,lt as default};
