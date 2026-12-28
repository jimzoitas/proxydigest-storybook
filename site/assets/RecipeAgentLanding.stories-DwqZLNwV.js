import{R as p}from"./RecipeAgentLanding-mp2xv30c.js";import"./iframe-BUjDPVnK.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-Duj3daH3.js";import"./landing-layout-Bs8o9nJi.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-D8P0kip3.js";import"./tooltip-qLwMXagb.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-C5eAhcoS.js";import"./ReactStore-Do30a4Gy.js";import"./index-CBr4ytjA.js";import"./index-Dc6qZ_wj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-YkHRL53g.js";import"./useIsoLayoutEffect-DkcCDjby.js";import"./useRenderElement-BB_tIBlD.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DM0QuNKW.js";import"./with-selector-Buwrg5K6.js";import"./FloatingRootStore-DZcnCl8-.js";import"./useOpenChangeComplete-D1Jtw7Xz.js";import"./useAnimationFrame-DiudNHzI.js";import"./useOnMount-BbywSjt7.js";import"./useTimeout-BKyPMRSh.js";import"./useTransitionStatus-CoTFTGoj.js";import"./store-BHFolFGe.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DRMg7m6a.js";import"./useBaseUiId-Bq6FeMr2.js";import"./safePolygon-DexWUnN8.js";import"./useFocus-DVzhC-26.js";import"./usePopupHandleStore-RfhXtxBW.js";import"./FloatingPortalLite-AxHvSPi9.js";import"./usePositioner-DlhPI6rv.js";import"./DirectionContext-D1GEGLmD.js";import"./useRender-CWNTzKgy.js";import"./separator-5cNDDuUr.js";import"./Separator-BDvzUMah.js";import"./button-3qej3w8g.js";import"./loader-circle-C1Kr90Z2.js";import"./createLucideIcon-rKKatfk3.js";import"./sparkle-DdnGlwpy.js";import"./plus-RzjCoQue.js";import"./sparkles-spRHForm.js";import"./indicator-BWcrOu8w.js";import"./Button-DJewK78r.js";import"./useButton-CR1MAiBA.js";import"./search-CRfbql3V.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,lt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
