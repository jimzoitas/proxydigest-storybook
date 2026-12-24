import{R as p}from"./RecipeAgentLanding-BMmWuVod.js";import"./iframe-3L7_7LHR.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-DUXJ8vls.js";import"./landing-layout-BgzJ5FCi.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-CvSGs7Zc.js";import"./tooltip-BOFeI7sb.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BoV9AYA5.js";import"./ReactStore-Br5CSTVY.js";import"./index-COHnr3A7.js";import"./index-Iq1q-XVZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D2VQPsGt.js";import"./useIsoLayoutEffect-Dj5i0e14.js";import"./useRenderElement-1Ny6Hd-v.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-yGlQgNrO.js";import"./with-selector-BYz0uhQ3.js";import"./FloatingRootStore-CzHIYt_p.js";import"./useOpenChangeComplete-B4KQrfmH.js";import"./useAnimationFrame-WAH6I_IQ.js";import"./useOnMount-y89t_ybK.js";import"./useTimeout-f6eFu8_n.js";import"./useTransitionStatus-BLBj3FMS.js";import"./store-D6aVZDpV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-ClI5Jyq8.js";import"./useBaseUiId-CihZpSfI.js";import"./safePolygon-mMIagJY0.js";import"./useFocus-C_D6XZtJ.js";import"./usePopupHandleStore-b1wJatGi.js";import"./FloatingPortalLite-w8f24ki7.js";import"./usePositioner-C6tSFcFh.js";import"./DirectionContext-Co71_NbG.js";import"./useRender-BVWh1EBI.js";import"./separator-D5wn5lmC.js";import"./Separator-BIzvSO1-.js";import"./button-DjCCWDuL.js";import"./loader-circle-BnlduKG-.js";import"./createLucideIcon-CPNlauE0.js";import"./sparkle-BdD815NG.js";import"./plus-DyrQpxiI.js";import"./sparkles-Bjohr-Jh.js";import"./indicator-ttUB1WHj.js";import"./Button-BdJjgXau.js";import"./useButton-BYFWDpSg.js";import"./search-Dfga0H9O.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,lt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
