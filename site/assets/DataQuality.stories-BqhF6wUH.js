import{j as t}from"./iframe-B7ew1KqZ.js";/* empty css                      */import{R as w,M as f,E as D,D as v,a as x}from"./RegenerateHint-DKxsJZ12.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DNAJtD7-.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Dn8icuH5.js";import"./useRender-BahDfjZA.js";import"./useRenderElement-D2uyA3TO.js";import"./Indicator-DLRbylsS.js";import"./cn-a2cGjBH1.js";import"./Button-D7DQeYuA.js";import"./useButton-pCuP0jwg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DJwqI4J5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BWG3lhAo.js";import"./createLucideIcon-Ba4d2DuS.js";import"./Typography-BAXlrhUE.js";import"./tooltip-Dq8YUOKx.js";/* empty css                 */import"./overlay-anchored-BX9_E4re.js";import"./numeric-defaults-CmUSL4q5.js";import"./TooltipProvider-By4ahqaY.js";import"./ReactStore-DpYD4_ve.js";import"./index-CC7gbseE.js";import"./index-BzsjNb5y.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CIvHH7Kc.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Cn1KG03w.js";import"./with-selector-C3QkLdGR.js";import"./FloatingRootStore-Cs2LH6li.js";import"./useOpenChangeComplete-KpC2y6E3.js";import"./useAnimationFrame-BEuQZfdZ.js";import"./useOnMount-DaL8K-Z9.js";import"./useTimeout-CfWdj98v.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D0ou-Zz-.js";import"./store-CSM1eWxG.js";import"./useValueAsRef-BQwSWYzE.js";import"./useBaseUiId-iw4CRLs5.js";import"./safePolygon-UTGOJ5b4.js";import"./useFocus-LvmSPLMz.js";import"./usePopupHandleStore-BiU2DMko.js";import"./FloatingPortalLite-B7slV6ZQ.js";import"./usePositioner-DenbNIYD.js";import"./DirectionContext-C5u2Ao2v.js";import"./as-child-button-B7vEOBK8.js";import"./overlay-events-DDuv0ecU.js";/* empty css                            */import"./PopoverPopup-CQQOlOLA.js";import"./useTriggerFocusGuards-aJ2Wfl3Z.js";import"./useOpenInteractionType-CvcVO_jK.js";import"./useValueChanged-D1_4qTeX.js";import"./inertValue-D66w4CZ3.js";import"./useTriggerSwitchTransition-BFb0bCWa.js";import"./useAnchoredPopupScrollLock-DEa911Hm.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D7Al92qC.js";import"./PreviewCardPopup-CTUpFhxm.js";import"./use-group-length-CAIBN1-a.js";import"./index-C6spud9v.js";import"./trackPosthogEvent-FF2kJOQn.js";import"./store-Ps8H_oPH.js";import"./index-BQtWxsvZ.js";import"./helpers-C0lW0BVU.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-EAYcOgKn.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CI--J9KI.js";import"./scale-CnGOdW8I.js";import"./flask-conical-C04uwAuY.js";import"./square-pen-Onhtd1QJ.js";import"./index-WD6qd0jU.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./useTranslation-BH-o3AoQ.js";import"./triangle-alert-B0TZ2-1n.js";import"./x-DEYPxoLz.js";import"./tooltip-core-BCNI9c4y.js";import"./badge-CdJvUHFn.js";const{expect:a,userEvent:I,within:i}=__STORYBOOK_MODULE_TEST__,k=[{code:"missing_density",name:"Missing density",description:"No density is stored for this ingredient.",affectedResources:[{resourceType:"ingredient",resourceId:12,resourceName:"Oat flour"}]}];function y({empty:e,dismissible:s,showDetails:b,hasDensity:h,volumeUnit:B,estimated:E,showRegenerate:T}){const g=e?[]:k;return t.jsxs("div",{className:"pf-story-data-quality-examples",children:[t.jsx(x,{disclaimers:g,dismissible:s,showDetails:b}),t.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[t.jsx("span",{children:"Oat flour — 20 mL"}),t.jsx(v,{disclaimers:g}),t.jsx(f,{hasDensity:h==="unknown"?void 0:h==="available",isVolumeUnit:B}),E&&t.jsx(D,{})]}),t.jsx(w,{show:T})]})}const ot={title:"Components/Feedback/Data Quality",component:y,subcomponents:{DisclaimerBanner:x,DisclaimerIndicator:v,EstimatedBadge:D,MissingDensityMarker:f,RegenerateHint:w},tags:["autodocs"],args:{empty:!1,dismissible:!0,showDetails:!1,hasDensity:"missing",volumeUnit:!0,estimated:!0,showRegenerate:!0},argTypes:{hasDensity:{control:"inline-radio",options:["missing","available","unknown"]}},parameters:{docs:{description:{component:"Actual disclaimer and density indicators. DisclaimerBanner accepts the backend Disclaimer[] shape, optional title/description, dismissible (default true), showDetails (default false), and optional dismissKey. With a resource key, dismissal is scoped in sessionStorage to the disclaimer fingerprint; changed resource/gaps reappear. Without a key this fixture dismisses only in memory. Empty input renders no banner/indicator. The compact indicator and estimated badge expose their tooltip by keyboard focus. MissingDensityMarker renders only when hasDensity is explicitly false AND isVolumeUnit=true; unknown never invents a warning. EstimatedBadge supports a tooltip override. RegenerateHint is informational and conditional on show, not an action. Hosts select relevant server disclaimers and own calculations/regeneration; fixtures do not certify calculated nutrition or execute AI requests. Dismissal retains the product analytics event."}}},render:e=>t.jsx(y,{...e})},r={},n={args:{showDetails:!0}},o={play:async({canvasElement:e})=>{const s=i(e);await I.click(s.getByTestId("disclaimer-banner-dismiss")),await a(s.queryByRole("alert")).not.toBeInTheDocument()}},m={args:{dismissible:!1},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("disclaimer-banner-dismiss")).not.toBeInTheDocument()}},c={args:{hasDensity:"unknown"},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},p={args:{volumeUnit:!1},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},l={args:{empty:!0,estimated:!1,showRegenerate:!1,hasDensity:"available"},play:async({canvasElement:e})=>{await a(i(e).queryByRole("alert")).not.toBeInTheDocument()}},d={play:async({canvasElement:e})=>{const s=i(e).getByTestId("disclaimer-indicator");s.focus(),await a(s).toHaveFocus(),await a(s).toHaveAccessibleName()}},u={render:e=>t.jsxs("div",{className:"pf-story-stack",children:[t.jsxs("ol",{children:[t.jsx("li",{children:"Summary banner announces a server data gap."}),t.jsx("li",{children:"Optional authored detail list identifies affected resources."}),t.jsx("li",{children:"Row indicators explain local warning/estimate conditions."}),t.jsx("li",{children:"Regeneration hint remains informational; the host owns the action."})]}),t.jsx(y,{...e})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    showDetails: true
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByTestId("disclaimer-banner-dismiss"));
    await expect(c.queryByRole("alert")).not.toBeInTheDocument();
  }
}`,...o.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    dismissible: false
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByTestId("disclaimer-banner-dismiss")).not.toBeInTheDocument();
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    hasDensity: "unknown"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByTestId("missing-density-marker")).not.toBeInTheDocument();
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    volumeUnit: false
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByTestId("missing-density-marker")).not.toBeInTheDocument();
  }
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    empty: true,
    estimated: false,
    showRegenerate: false,
    hasDensity: "available"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole("alert")).not.toBeInTheDocument();
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const indicator = within(canvasElement).getByTestId("disclaimer-indicator");
    indicator.focus();
    await expect(indicator).toHaveFocus();
    await expect(indicator).toHaveAccessibleName();
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-story-stack">
      <ol>
        <li>Summary banner announces a server data gap.</li>
        <li>Optional authored detail list identifies affected resources.</li>
        <li>Row indicators explain local warning/estimate conditions.</li>
        <li>
          Regeneration hint remains informational; the host owns the action.
        </li>
      </ol>
      <DataQualityExample {...args} />
    </div>
}`,...u.parameters?.docs?.source}}};const mt=["Playground","Details","Dismiss","NonDismissible","UnknownDensity","MassUnit","Empty","KeyboardIndicator","Anatomy"];export{u as Anatomy,n as Details,o as Dismiss,l as Empty,d as KeyboardIndicator,p as MassUnit,m as NonDismissible,r as Playground,c as UnknownDensity,mt as __namedExportsOrder,ot as default};
