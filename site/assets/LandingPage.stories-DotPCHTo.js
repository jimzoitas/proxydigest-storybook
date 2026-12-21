import{L as l}from"./LandingPage-CRJA7ApR.js";import"./iframe-Do6wR9px.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DXfWx-YY.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BGq2uubj.js";import"./useRender-BJ-7AyyC.js";import"./useRenderElement-DuwmxAOI.js";import"./Indicator-CuDdeidz.js";import"./cn-a2cGjBH1.js";import"./Button-CABJw-pM.js";import"./useButton-D1zZzXhi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BlxX8FXE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B2FoTDQZ.js";import"./createLucideIcon-D9t0PjYw.js";import"./separator-CclLi7be.js";import"./Separator-C709VBCd.js";import"./Typography-D8nObJ29.js";import"./tooltip-Yvx4nQIj.js";/* empty css                 */import"./overlay-anchored-Cg1x-CFE.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-BB1A1XrZ.js";import"./ReactStore-C0jyCGU_.js";import"./index-5uq8aM0c.js";import"./index-CwveWABQ.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Cj-xqvic.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DJA63h5F.js";import"./with-selector-DcOvkI7q.js";import"./FloatingRootStore-BwTkfi12.js";import"./useOpenChangeComplete-D8yBsJiY.js";import"./useAnimationFrame-C6dyqjbi.js";import"./useOnMount-C09pZT3V.js";import"./useTimeout-DqwDp3JN.js";import"./useTransitionStatus-Bb1SU8Ep.js";import"./store-vwyBCppj.js";import"./useValueAsRef-BtgWDiKF.js";import"./useBaseUiId-CvthjnWY.js";import"./safePolygon-DBsEEcPD.js";import"./useFocus-2db_ntNK.js";import"./usePopupHandleStore-BbUYRJWO.js";import"./FloatingPortalLite-Bs9zxX_7.js";import"./usePositioner-C4jytKRQ.js";import"./DirectionContext-CtASsVIb.js";import"./as-child-button-ChKN7ypB.js";import"./overlay-events-B0Ip21jA.js";/* empty css                            */import"./PopoverPopup-BxOJDVkE.js";import"./useTriggerFocusGuards-CkcY15QX.js";import"./useOpenInteractionType-BfSMlkJk.js";import"./useValueChanged-klhZQKXS.js";import"./inertValue-DdZ7nkyu.js";import"./useTriggerSwitchTransition-GBNm7M6c.js";import"./useAnchoredPopupScrollLock-CUbK0Z-v.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-9aRbrtte.js";import"./PreviewCardPopup-DSGBYY5n.js";import"./use-group-length-9_XhDpVK.js";import"./useTranslation-CTEWgD5H.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
