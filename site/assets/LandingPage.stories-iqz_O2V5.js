import{L as l}from"./LandingPage-Ch96FBj1.js";import"./iframe-BHTM7ICb.js";import"./preload-helper-PPVm8Dsz.js";import"./button-D03WDxHs.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Cvjo6Gf2.js";import"./useRender-UUjKcALz.js";import"./useRenderElement-DAc_evNv.js";import"./Indicator-DMe9DXMG.js";import"./cn-a2cGjBH1.js";import"./Button-DhaVe3Pc.js";import"./useButton-DE3X1SSh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DWYTXfjy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dr6-wuvG.js";import"./createLucideIcon-Dyjsqi2X.js";import"./separator-DfhftZBH.js";import"./Separator-BVg8terN.js";import"./Typography-Bg_vu8oA.js";import"./tooltip-WGuxIHTM.js";/* empty css                 */import"./overlay-anchored-D-MTUNCS.js";import"./numeric-defaults-CmUSL4q5.js";import"./TooltipProvider-D6HmEtde.js";import"./ReactStore-j6EUT8N4.js";import"./index-c-KpwwTE.js";import"./index-BHnBPLL_.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-rs4Ho6Q4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BNECF3LD.js";import"./with-selector-B-uzoqSb.js";import"./FloatingRootStore-BZS18lq2.js";import"./useOpenChangeComplete-BakFGN74.js";import"./useAnimationFrame-BWFXTg9O.js";import"./useOnMount-D8dnaa7J.js";import"./useTimeout-DTNTl38g.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-gFK3WbZy.js";import"./store-Da_0VK7u.js";import"./useValueAsRef-CRQZ4rPz.js";import"./useBaseUiId-DWTfcxuz.js";import"./safePolygon-Bn5ZXwCl.js";import"./useFocus-BghVD749.js";import"./usePopupHandleStore-B8Si4Gct.js";import"./FloatingPortalLite-C0ZzjZWB.js";import"./usePositioner-2TKNVUWI.js";import"./DirectionContext-Byd0PSVg.js";import"./as-child-button-Bv5fGdme.js";import"./overlay-events-BoFjlnqK.js";/* empty css                            */import"./PopoverPopup-BegDvYIe.js";import"./useTriggerFocusGuards-DHGTsR0y.js";import"./useOpenInteractionType-BE8N5s9f.js";import"./useValueChanged-BumPvHZR.js";import"./inertValue-1sdK9tIp.js";import"./useTriggerSwitchTransition-XPU3Ei6Z.js";import"./useAnchoredPopupScrollLock-CfO053qD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BIeCjaT1.js";import"./PreviewCardPopup-dezlBl7u.js";import"./use-group-length-DBSHiot9.js";import"./useTranslation-DyFCJ5W1.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
