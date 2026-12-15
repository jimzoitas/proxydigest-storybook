import{R as p}from"./RecipeAgentLanding-DOFzfsIw.js";import"./iframe-BsAl6Sa_.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-C4sXb2kR.js";import"./landing-layout-CbAaKvKn.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-JBIr8NdP.js";import"./tooltip-DHaC8Fir.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DRcbEASK.js";import"./ReactStore-DQDyePqS.js";import"./index-CzcO0qz7.js";import"./index-B9TONg8Z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DqKsdC5t.js";import"./useIsoLayoutEffect-M-4Wpauv.js";import"./useRenderElement-gHkvd7fG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BgeSxt39.js";import"./with-selector-DlUVWgFH.js";import"./FloatingRootStore-CKZRaLpI.js";import"./useOpenChangeComplete-DtN4XdSP.js";import"./useAnimationFrame-gSJXAqu9.js";import"./useOnMount-DYUkjYsl.js";import"./useTimeout-C1qVtmOK.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-gHQJ3Dxh.js";import"./store-SMXkMIgy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DSRaxZ7I.js";import"./useBaseUiId-0TWKCUhR.js";import"./safePolygon-Dr-WknvY.js";import"./useFocus-CZJe61-q.js";import"./usePopupHandleStore-BVmake-6.js";import"./FloatingPortalLite-D4-AKKtC.js";import"./usePositioner-C5c3j8Uw.js";import"./DirectionContext-DV8-hmN6.js";import"./useRender-LQO7Jkv8.js";import"./separator-DSGemeoT.js";import"./Separator-CZ2A6J5W.js";import"./button-Boz-g-t0.js";import"./indicator-cTGK9osh.js";import"./Button-BzUGCNZ4.js";import"./useButton-x1zgUIn0.js";import"./loader-circle-0Cnn71lR.js";import"./createLucideIcon-EFLhlGgX.js";import"./plus-BfjQh1lV.js";import"./search-C9T-S8DA.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,ct={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const lt=["FormulationAndAgentic"];export{o as FormulationAndAgentic,lt as __namedExportsOrder,ct as default};
