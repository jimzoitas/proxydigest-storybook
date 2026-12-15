import{L as l}from"./LandingPage-B_v7D1dq.js";import"./iframe-DqNC_tlw.js";import"./preload-helper-PPVm8Dsz.js";import"./button-ChFDYuf9.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Yp75R-NM.js";import"./useRender-DraDHNg4.js";import"./useRenderElement-CcpAQ9aQ.js";import"./Indicator-C3-NatPe.js";import"./cn-a2cGjBH1.js";import"./Button-BFJ4AWzm.js";import"./useButton-BWIwkOKy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-EzCssmyF.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BeNSxssc.js";import"./createLucideIcon-BppfebZd.js";import"./separator-DpLwf58Z.js";import"./Separator-CJDn9eBy.js";import"./Typography-Cdx8o_QW.js";import"./tooltip-CbkCCHfq.js";/* empty css                 */import"./overlay-anchored-C5zAmrwh.js";import"./numeric-defaults-DQKumqOc.js";import"./TooltipProvider-r27Ql19-.js";import"./ReactStore-DJ-3Le2q.js";import"./index-B4zIzd6z.js";import"./index-DkcQbpoe.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CM5T-c6A.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-WZ7S1QoX.js";import"./with-selector-B7qxnJ4r.js";import"./FloatingRootStore-BzQ5T8qA.js";import"./useOpenChangeComplete-c0epT2Oe.js";import"./useAnimationFrame-BIUgbLzP.js";import"./useOnMount-BqYqLAen.js";import"./useTimeout-B-OZUzqg.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BUYQvmnA.js";import"./store-Bk1Fh4_-.js";import"./useValueAsRef-DOFESRJM.js";import"./useBaseUiId-CuZkhRxE.js";import"./safePolygon-Bh8GRAow.js";import"./useFocus-C1UI0sns.js";import"./usePopupHandleStore-Da_7loOc.js";import"./FloatingPortalLite-2ch51lbf.js";import"./usePositioner-DMfT9GMf.js";import"./DirectionContext-isFc8ise.js";import"./as-child-button-DI1hO39v.js";import"./overlay-events-BqL4nzDx.js";/* empty css                            */import"./PopoverPopup-C4iYhQN1.js";import"./useTriggerFocusGuards-Bm7ak4D1.js";import"./useOpenInteractionType-BQ4yhFdB.js";import"./useValueChanged-CuUG9eYr.js";import"./inertValue-HZvaOBeU.js";import"./useTriggerSwitchTransition-B49VMVg2.js";import"./useAnchoredPopupScrollLock-Bj8rPWyH.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B8OyXvfS.js";import"./PreviewCardPopup-CdIlwAL6.js";import"./use-group-length-BMMtw0O-.js";import"./useTranslation-B_Hr4w5Y.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
