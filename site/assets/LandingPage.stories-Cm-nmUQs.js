import{L as l}from"./LandingPage-I-pi9rcC.js";import"./iframe-D4wypHJ6.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BMthaiLL.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DNVke5Nv.js";import"./useRender-BFEP4oiO.js";import"./useRenderElement-DkSZA_VI.js";import"./Indicator-B9WDjKew.js";import"./cn-a2cGjBH1.js";import"./Button-Cm583iUN.js";import"./useButton-93xT5wkQ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-xuSdYMOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B21YgVmE.js";import"./createLucideIcon-CgbRoxkD.js";import"./separator-B98xXQ1d.js";import"./Separator-Xsjm25GC.js";import"./Typography-DeZr8nVQ.js";import"./tooltip-DF-D_bl5.js";/* empty css                 */import"./overlay-anchored-CSvPUUCM.js";import"./numeric-defaults-ob1_9KxY.js";import"./TooltipProvider-CaWts6ub.js";import"./ReactStore-Df_FTOgd.js";import"./index-BrPsrRZX.js";import"./index-Bj56nrCu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CvUKBuVG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-XqRi-38L.js";import"./with-selector-SBUcsWy_.js";import"./FloatingRootStore-BKhZTNb6.js";import"./useOpenChangeComplete-BXkpgCRj.js";import"./useAnimationFrame-D9m7YVkp.js";import"./useOnMount-BYiJwIWV.js";import"./useTimeout-ChnTSlWy.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-COxHqkq2.js";import"./store-B-JoUK9Y.js";import"./useValueAsRef-B2_5_9Eu.js";import"./useBaseUiId-PGIT4f3H.js";import"./safePolygon-C-0Famem.js";import"./useFocus-D1TF5gti.js";import"./usePopupHandleStore-CMRqlxzQ.js";import"./FloatingPortalLite-B4WE9NET.js";import"./usePositioner-DzxuY76F.js";import"./DirectionContext-BjtbnZL7.js";import"./as-child-button-CSIbdV8Q.js";import"./overlay-events-71RsVUdc.js";/* empty css                            */import"./PopoverPopup-dJbYzXil.js";import"./useTriggerFocusGuards-D0oVuKje.js";import"./useOpenInteractionType-jvOqihOC.js";import"./useValueChanged-Dm6jjCCs.js";import"./inertValue-LPXeMeX1.js";import"./useTriggerSwitchTransition-7_03ChLe.js";import"./useAnchoredPopupScrollLock-BBhIDZG9.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-tFqMCZ9f.js";import"./PreviewCardPopup-DUFO4cgp.js";import"./use-group-length-exzC4tJN.js";import"./useTranslation-hJjwa-Lk.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Open local example"
    }));
    await expect(args.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1);
    await expect(c.getByRole("button", {
      name: "Unavailable example"
    })).toBeDisabled();
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    actionButtons: undefined
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Develop and compare a complete collection of product concepts",
    description: "This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."
      }
    }
  }
}`,...a.parameters?.docs?.source}}};const Ot=["Playground","ExplicitActions","EarlyAccessPlaceholder","LongCopy","Anatomy"];export{a as Anatomy,o as EarlyAccessPlaceholder,e as ExplicitActions,r as LongCopy,t as Playground,Ot as __namedExportsOrder,kt as default};
