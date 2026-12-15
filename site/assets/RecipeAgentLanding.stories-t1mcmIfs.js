import{R as p}from"./RecipeAgentLanding-CZc-cJDr.js";import"./iframe-BJPhTSVj.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-Ckr9LGnr.js";import"./landing-layout-B2JAtVdr.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-69VwHKaH.js";import"./tooltip-CubI6Q_3.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BVVNTlo_.js";import"./ReactStore-CU6rNl4v.js";import"./index-Cwryxs7i.js";import"./index-Dw4PVXox.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-AyFcZmhC.js";import"./useIsoLayoutEffect-oPjJkccr.js";import"./useRenderElement-C3-wVARa.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BX9w6pgK.js";import"./with-selector-tnsxTcxS.js";import"./FloatingRootStore-CO-ezAg_.js";import"./useOpenChangeComplete-CIZis-_p.js";import"./useAnimationFrame-DSEFFSA4.js";import"./useOnMount-Dxorz7qB.js";import"./useTimeout-BChmvQ44.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-C3AGCTBL.js";import"./store-CrTFbota.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DU5ViY2x.js";import"./useBaseUiId-BDhvD_JV.js";import"./safePolygon-1RJdt3bi.js";import"./useFocus-DKQPRMwK.js";import"./usePopupHandleStore-BjSNhxX6.js";import"./FloatingPortalLite-aCBjGBjr.js";import"./usePositioner-QTRGItTu.js";import"./DirectionContext-ByosEJuG.js";import"./useRender-Cs-Hjgoe.js";import"./separator-6tCQygEf.js";import"./Separator-BVh7WJ0c.js";import"./button-OjsZkeGB.js";import"./indicator-Cz0Zr-X1.js";import"./Button-BLN0ALyu.js";import"./useButton-DXs3YpkN.js";import"./loader-circle-DBaXsoiy.js";import"./createLucideIcon-CH0PnAE3.js";import"./plus-C5Iqh6sy.js";import"./search-CLe9Z8cL.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,ct={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
