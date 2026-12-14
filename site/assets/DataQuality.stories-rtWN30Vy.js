import{j as t}from"./iframe-C8-gJaEX.js";/* empty css                      */import{R as w,M as f,E as D,D as v,a as x}from"./RegenerateHint-CXTztw3Q.js";import"./preload-helper-PPVm8Dsz.js";import"./button-P4nUxHTP.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-G-Gwi5RP.js";import"./useRender-DjXjySLk.js";import"./useRenderElement-B1a987xY.js";import"./Indicator-C8VcmaCg.js";import"./cn-a2cGjBH1.js";import"./Button-DTfcq8G5.js";import"./useButton-B-Jk93wF.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DfSILjYj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BSh8P0KM.js";import"./createLucideIcon-8jEwiKCC.js";import"./Typography-DVHV6hrn.js";import"./tooltip-BDSU7Sf2.js";/* empty css                 */import"./overlay-anchored-DD8oGP7V.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-C5IA-PWR.js";import"./ReactStore-DVQ3BbnG.js";import"./index-CY1VfF92.js";import"./index-DWnbFTBu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DGgv2k_x.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-IZJcfvwc.js";import"./with-selector-BSTh95Tu.js";import"./FloatingRootStore-BcWtts7K.js";import"./useOpenChangeComplete-BYy_H8Dt.js";import"./useAnimationFrame-C91Kt0Oq.js";import"./useOnMount-DbkGkVlj.js";import"./useTimeout-x_5MXzUm.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-igc8mYTs.js";import"./store-DnEWBaYv.js";import"./useValueAsRef-Br9c4tah.js";import"./useBaseUiId-DoaJYOxc.js";import"./safePolygon-f_1AMAds.js";import"./useFocus-KjNvwvxi.js";import"./usePopupHandleStore-COrpx1j8.js";import"./FloatingPortalLite-BZZ3WTem.js";import"./usePositioner-CDN0LUUI.js";import"./DirectionContext-BNuQJnqc.js";import"./as-child-button-4wSTbuLs.js";import"./overlay-events-BlPyVoTv.js";/* empty css                            */import"./PopoverPopup-DeC5YzAm.js";import"./useTriggerFocusGuards-LmcNM_Eb.js";import"./useOpenInteractionType-CnZhw9cq.js";import"./useValueChanged-C8rstfQA.js";import"./inertValue-CKBTbzpn.js";import"./useTriggerSwitchTransition-D3EsQ8mU.js";import"./useAnchoredPopupScrollLock-zxijG4XG.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DQ-76esz.js";import"./PreviewCardPopup-9gzQCIV2.js";import"./use-group-length-CQ6LVuU9.js";import"./index-C6spud9v.js";import"./trackPosthogEvent-jGVjCqNO.js";import"./store-W9vrK4Fb.js";import"./index-BQtWxsvZ.js";import"./helpers-PfPGip62.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-C_6reTU6.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CRcJS5v9.js";import"./scale-DGz-gPUV.js";import"./flask-conical-UnSgJreA.js";import"./square-pen-DW20mhUg.js";import"./index-BWXYf-ra.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./useTranslation-HCiDiT2d.js";import"./triangle-alert-CQXYBWqt.js";import"./x-CYfA23tJ.js";import"./tooltip-core-G_1sihwA.js";import"./badge-Cs6VytuV.js";const{expect:i,userEvent:I,within:a}=__STORYBOOK_MODULE_TEST__,k=[{code:"missing_density",name:"Missing density",description:"No density is stored for this ingredient.",affectedResources:[{resourceType:"ingredient",resourceId:12,resourceName:"Oat flour"}]}];function y({empty:e,dismissible:s,showDetails:b,hasDensity:h,volumeUnit:B,estimated:E,showRegenerate:T}){const g=e?[]:k;return t.jsxs("div",{className:"pf-story-data-quality-examples",children:[t.jsx(x,{disclaimers:g,dismissible:s,showDetails:b}),t.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[t.jsx("span",{children:"Oat flour — 20 mL"}),t.jsx(v,{disclaimers:g}),t.jsx(f,{hasDensity:h==="unknown"?void 0:h==="available",isVolumeUnit:B}),E&&t.jsx(D,{})]}),t.jsx(w,{show:T})]})}const mt={title:"Components/Feedback/Data Quality",component:y,subcomponents:{DisclaimerBanner:x,DisclaimerIndicator:v,EstimatedBadge:D,MissingDensityMarker:f,RegenerateHint:w},tags:["autodocs"],args:{empty:!1,dismissible:!0,showDetails:!1,hasDensity:"missing",volumeUnit:!0,estimated:!0,showRegenerate:!0},argTypes:{hasDensity:{control:"inline-radio",options:["missing","available","unknown"]}},parameters:{docs:{description:{component:"Actual disclaimer and density indicators. DisclaimerBanner accepts the backend Disclaimer[] shape, optional title/description, dismissible (default true), showDetails (default false), and optional dismissKey. With a resource key, dismissal is scoped in sessionStorage to the disclaimer fingerprint; changed resource/gaps reappear. Without a key this fixture dismisses only in memory. Empty input renders no banner/indicator. The compact indicator and estimated badge expose their tooltip by keyboard focus. MissingDensityMarker renders only when hasDensity is explicitly false AND isVolumeUnit=true; unknown never invents a warning. EstimatedBadge supports a tooltip override. RegenerateHint is informational and conditional on show, not an action. Hosts select relevant server disclaimers and own calculations/regeneration; fixtures do not certify calculated nutrition or execute AI requests. Dismissal retains the product analytics event."}}},render:e=>t.jsx(y,{...e})},r={},n={args:{showDetails:!0}},o={play:async({canvasElement:e})=>{const s=a(e);await I.click(s.getByTestId("disclaimer-banner-dismiss")),await i(s.queryByRole("alert")).not.toBeInTheDocument()}},m={args:{dismissible:!1},play:async({canvasElement:e})=>{await i(a(e).queryByTestId("disclaimer-banner-dismiss")).not.toBeInTheDocument()}},c={args:{hasDensity:"unknown"},play:async({canvasElement:e})=>{await i(a(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},p={args:{volumeUnit:!1},play:async({canvasElement:e})=>{await i(a(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},l={args:{empty:!0,estimated:!1,showRegenerate:!1,hasDensity:"available"},play:async({canvasElement:e})=>{await i(a(e).queryByRole("alert")).not.toBeInTheDocument()}},d={play:async({canvasElement:e})=>{const s=a(e).getByTestId("disclaimer-indicator");s.focus(),await i(s).toHaveFocus(),await i(s).toHaveAccessibleName()}},u={render:e=>t.jsxs("div",{className:"pf-story-stack",children:[t.jsxs("ol",{children:[t.jsx("li",{children:"Summary banner announces a server data gap."}),t.jsx("li",{children:"Optional authored detail list identifies affected resources."}),t.jsx("li",{children:"Row indicators explain local warning/estimate conditions."}),t.jsx("li",{children:"Regeneration hint remains informational; the host owns the action."})]}),t.jsx(y,{...e})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};const ct=["Playground","Details","Dismiss","NonDismissible","UnknownDensity","MassUnit","Empty","KeyboardIndicator","Anatomy"];export{u as Anatomy,n as Details,o as Dismiss,l as Empty,d as KeyboardIndicator,p as MassUnit,m as NonDismissible,r as Playground,c as UnknownDensity,ct as __namedExportsOrder,mt as default};
