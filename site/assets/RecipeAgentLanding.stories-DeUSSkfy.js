import{R as p}from"./RecipeAgentLanding-C3gbbncx.js";import"./iframe-BpFKmz7z.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-sizE0eQG.js";import"./landing-layout-CdIRo4py.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-JS-kW3S5.js";import"./tooltip-cU3klvUa.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BxkHMMTL.js";import"./ReactStore-CA8wQtHp.js";import"./index-BjaLWxHi.js";import"./index-B71ZDfNh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BymtMScj.js";import"./useIsoLayoutEffect-wePfY-jZ.js";import"./useRenderElement-BMpKdsTn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DloStiAj.js";import"./with-selector-DasNG362.js";import"./FloatingRootStore-DSNKSLWH.js";import"./useOpenChangeComplete-ecK3Hvtz.js";import"./useAnimationFrame-CvOhL4WE.js";import"./useOnMount-Mi5DRSMw.js";import"./useTimeout-Ck53_DJh.js";import"./useTransitionStatus-BbSL-QeV.js";import"./store-D2ezIuTN.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DYOmnyV6.js";import"./useBaseUiId-CBfEQRG-.js";import"./safePolygon-CBbHuj_k.js";import"./useFocus-Dq9-Qws7.js";import"./usePopupHandleStore-DIryhsKI.js";import"./FloatingPortalLite-ChGnuEs4.js";import"./usePositioner-B7i3hDJU.js";import"./DirectionContext-DSKI1vgP.js";import"./useRender-Bjrjcuyc.js";import"./separator-BeSZ3jpy.js";import"./Separator-BHZ-vDwZ.js";import"./button-BDCcxm07.js";import"./indicator-0NHGkrsS.js";import"./Button-C5VpyF7Y.js";import"./useButton-WPJiEmu4.js";import"./loader-circle-CjRdXuYM.js";import"./createLucideIcon-BDbBdcHb.js";import"./plus-ByNC_wTh.js";import"./search-Bm2KxJZv.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
