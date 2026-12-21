import{R as p}from"./RecipeAgentLanding-Dc29Hupp.js";import"./iframe-BmByrr4k.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-CvrIsu5J.js";import"./landing-layout-LI22ChIK.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-EoE8Fgl4.js";import"./tooltip-Dsku1Chc.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-C7D8AY8y.js";import"./ReactStore-_Syk8YGd.js";import"./index-DmV6dYil.js";import"./index-CwVL2OWv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BifPFf0I.js";import"./useIsoLayoutEffect-y9zYCbI9.js";import"./useRenderElement-CfYZvgoT.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DNqVLOCM.js";import"./with-selector-BKTtyo5F.js";import"./FloatingRootStore-Fm0xhTKI.js";import"./useOpenChangeComplete-BcmCRlcX.js";import"./useAnimationFrame-BZ3rQzxo.js";import"./useOnMount-YcWfIKnH.js";import"./useTimeout-DQdmNlAx.js";import"./useTransitionStatus-HDGJAzXy.js";import"./store-BVPEdeLH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C9YDvKq3.js";import"./useBaseUiId-jbywS4kT.js";import"./safePolygon-DuvU5AMw.js";import"./useFocus-Doacxioh.js";import"./usePopupHandleStore-ifvmwZBK.js";import"./FloatingPortalLite-Da5_-kUs.js";import"./usePositioner-viivgkqg.js";import"./DirectionContext-D1rFwH0B.js";import"./useRender-C8ubuo-j.js";import"./separator-D1cRQhkj.js";import"./Separator-CsYQrf-R.js";import"./button-CyPDkL2b.js";import"./indicator-BbhpF3Oc.js";import"./Button-kIJ-NXAc.js";import"./useButton-DROOd3Sf.js";import"./loader-circle-BmXIy2Zn.js";import"./createLucideIcon-BQUw3Uu4.js";import"./plus-7wAjhNwz.js";import"./search-CjkSyNO8.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
