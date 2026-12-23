import{L as l}from"./LandingPage-D1qkF6ND.js";import"./iframe--lUCpGgJ.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BAmOVQeg.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-ChNmCH-Q.js";import"./useRender-aRmiq9Wg.js";import"./useRenderElement-p3KQMu65.js";import"./Indicator-BQThlt87.js";import"./cn-a2cGjBH1.js";import"./Button-V4mRU_4t.js";import"./useButton-CLntik08.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-bOg3ttA8.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-D4CmQA_B.js";import"./createLucideIcon-C5mvLbmv.js";import"./separator-DprnmMRx.js";import"./Separator-CEOJGRLU.js";import"./Typography-C8mjkZdM.js";import"./tooltip-D2oOsXMO.js";/* empty css                 */import"./overlay-anchored-DcYlw5Sq.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-DSWoVgs1.js";import"./ReactStore-D7AccLJt.js";import"./index-DF6pDMWZ.js";import"./index-yd6ni-bC.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DcNCdtyY.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BtBE2jrx.js";import"./with-selector-DACimwEk.js";import"./FloatingRootStore-LyiEKf0l.js";import"./useOpenChangeComplete-BwGWjLw_.js";import"./useAnimationFrame-DJlJwFVj.js";import"./useOnMount-CKiozzbL.js";import"./useTimeout-BnJoqPgA.js";import"./useTransitionStatus-DUmdn6aK.js";import"./store-DdxhJapr.js";import"./useValueAsRef-BSBUC7yl.js";import"./useBaseUiId-CmvV9zgr.js";import"./safePolygon-DoXoHDdo.js";import"./useFocus-CshBwE5w.js";import"./usePopupHandleStore-B0W7BehM.js";import"./FloatingPortalLite-D-UzxCMj.js";import"./usePositioner-AN-MOvSR.js";import"./DirectionContext-CKSJ0XQW.js";import"./as-child-button-Cy5e64nk.js";import"./overlay-events-CnX-QLoA.js";/* empty css                            */import"./PopoverPopup-BkD-V6PE.js";import"./useTriggerFocusGuards-BUuOI8Jq.js";import"./useOpenInteractionType-C7ga23Y7.js";import"./useValueChanged-B9-UOONt.js";import"./inertValue-TlfOUCXb.js";import"./useTriggerSwitchTransition--I-mR-dS.js";import"./useAnchoredPopupScrollLock-DLoSyIyZ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DhlZ8_28.js";import"./PreviewCardPopup-DEF-maZd.js";import"./use-group-length-DpqH5hbr.js";import"./useTranslation-B3C77Uty.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};const kt=["Playground","ExplicitActions","EarlyAccessPlaceholder","LongCopy","Anatomy"];export{a as Anatomy,o as EarlyAccessPlaceholder,e as ExplicitActions,r as LongCopy,t as Playground,kt as __namedExportsOrder,Ct as default};
