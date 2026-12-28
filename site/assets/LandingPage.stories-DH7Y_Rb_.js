import{L as l}from"./LandingPage-CMJUtIxL.js";import"./iframe-9vHCk13H.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DBNs6GDU.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CCdUBxXx.js";import"./useRender-CDvbVw0Z.js";import"./useRenderElement-CEoqrs7D.js";import"./Indicator-CdwS3qbN.js";import"./cn-a2cGjBH1.js";import"./Button-Dvbs-xJ0.js";import"./useButton-E6VPrajO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CQrBOO-Q.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C_AGyRu2.js";import"./createLucideIcon-A_HrEFZl.js";import"./separator-DqhX1Wtt.js";import"./Separator-D4EkHjAh.js";import"./Typography-DKjtDjNe.js";import"./tooltip-CqTY4WL7.js";/* empty css                 */import"./overlay-anchored-BJktcco9.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-DXJ0kxbL.js";import"./ReactStore--AQB8Cjh.js";import"./index-CGT1Q1B9.js";import"./index-By3fwoPL.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B1ItN28o.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B3ojhhau.js";import"./with-selector-BUdXvU-T.js";import"./FloatingRootStore-Dc7dV7XM.js";import"./useOpenChangeComplete-CwmywebT.js";import"./useAnimationFrame-DWeSlrue.js";import"./useOnMount-CajhSXcq.js";import"./useTimeout-DAEBCcX4.js";import"./useTransitionStatus-lrg2kPqL.js";import"./store-Cw5y7qy9.js";import"./useValueAsRef-DOs59A7I.js";import"./useBaseUiId-D55QBif9.js";import"./safePolygon-BTkWxA3y.js";import"./useFocus-D0UKeb47.js";import"./usePopupHandleStore-BmObOjAk.js";import"./FloatingPortalLite-CW617Qqm.js";import"./usePositioner-OW3Ekg1f.js";import"./DirectionContext-C9my5kYy.js";import"./as-child-button-CDoEiJtk.js";import"./overlay-events-B-WPAND6.js";/* empty css                            */import"./PopoverPopup-BxLxQHmm.js";import"./useTriggerFocusGuards-UfFBiHV_.js";import"./useOpenInteractionType-CxGPxqUU.js";import"./useValueChanged-CPcEdqBt.js";import"./inertValue-Bpexw030.js";import"./useTriggerSwitchTransition-BZD1Xj5_.js";import"./useAnchoredPopupScrollLock-DqMKukz3.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CmtvOZQJ.js";import"./PreviewCardPopup-t8UyU8QY.js";import"./use-group-length-BDOmD_uz.js";import"./useTranslation-BV3drZF_.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
