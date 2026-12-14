import{L as l}from"./LandingPage-BILov7_C.js";import"./iframe-91xs5pTf.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DZR6tWz4.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BRBHjsNr.js";import"./useRender-k9Ws8iiY.js";import"./useRenderElement-DMF2Q5C4.js";import"./Indicator-Cl9pDUaO.js";import"./cn-a2cGjBH1.js";import"./Button-DQYF0Gbz.js";import"./useButton-6k004Mdy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BdUlsmI7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BICq4pjn.js";import"./createLucideIcon-D4aq0Afk.js";import"./separator-CRaVvLVm.js";import"./Separator-B6-MOwZc.js";import"./Typography-Dm5WG-Cu.js";import"./tooltip-C7aN8XRl.js";/* empty css                 */import"./overlay-anchored-q4KKbWwY.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-BT-jS7iR.js";import"./ReactStore-CGTCMmKM.js";import"./index-COZn_8Aq.js";import"./index-BMJFfxKM.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DVCrse32.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DOAVR-JX.js";import"./with-selector-q06zRp3H.js";import"./FloatingRootStore-Cp1Sw8kb.js";import"./useOpenChangeComplete-B6oVjlg2.js";import"./useAnimationFrame-C-ipZOnK.js";import"./useOnMount-DaPlvlcM.js";import"./useTimeout-puo15w67.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BBgZOXbd.js";import"./store-DpAoKZLm.js";import"./useValueAsRef-vWV1JUUv.js";import"./useBaseUiId-CUEUsB7D.js";import"./safePolygon-VqSR2wcJ.js";import"./useFocus-DcWvuV7c.js";import"./usePopupHandleStore--nzGg9Ij.js";import"./FloatingPortalLite-CvKnilYI.js";import"./usePositioner-BcnjToqP.js";import"./DirectionContext-DQZY7wdQ.js";import"./as-child-button-CM_N30Pg.js";import"./overlay-events-DJwyi6aR.js";/* empty css                            */import"./PopoverPopup-BAJKdQRW.js";import"./useTriggerFocusGuards-CQar0GI4.js";import"./useOpenInteractionType-Dd2a4UvH.js";import"./useValueChanged-AOuWlG3a.js";import"./inertValue-BJDctQdm.js";import"./useTriggerSwitchTransition-Do16HzKJ.js";import"./useAnchoredPopupScrollLock-QQ8loZTN.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C-wGb8d9.js";import"./PreviewCardPopup-D7ZinMSV.js";import"./use-group-length-DcxiQFmi.js";import"./useTranslation-DbX1A_Ik.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
