import{j as e}from"./iframe-CS3kSfm4.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-cnVMp5Jc.js";import{P as l}from"./PermissionIcons-DAQkTLRG.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-Bjg5wleM.js";import"./tooltip-C_IZ1Uph.js";/* empty css                 */import"./overlay-anchored-DyyWbOPv.js";import"./numeric-defaults-Vreoz46H.js";import"./slot-Cd-cLtZu.js";import"./useRender-Dq9xfSSj.js";import"./useRenderElement-9gsvmruX.js";import"./TooltipProvider-CS-3e1d1.js";import"./ReactStore-ptmNBKyU.js";import"./index-9EZoFpgR.js";import"./index-_S8MUjfu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BmLHy4pd.js";import"./useIsoLayoutEffect-BxyFeXel.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Dnk8TNoh.js";import"./with-selector-BPtE8txf.js";import"./FloatingRootStore-Cig8HuzD.js";import"./useOpenChangeComplete-XPl8W6Kt.js";import"./useAnimationFrame-D2iwu7vL.js";import"./useOnMount-CxZ_zbKU.js";import"./useTimeout-Ctqf9_Zz.js";import"./useTransitionStatus--zUaM00B.js";import"./store-CoeZZcVH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D4chax2g.js";import"./useBaseUiId-GI3z-vzD.js";import"./safePolygon-Ckjulq_G.js";import"./useFocus-DNougcQA.js";import"./usePopupHandleStore-C1p3y1cE.js";import"./FloatingPortalLite-sjtz-LV5.js";import"./usePositioner-CwHUaWLd.js";import"./DirectionContext-D40uWz50.js";import"./as-child-button-D7qoyL_c.js";import"./overlay-events-CSO3FRi6.js";/* empty css                            */import"./PopoverPopup-B3OteTKc.js";import"./useButton-YFNugRXZ.js";import"./useTriggerFocusGuards-CL0daRWy.js";import"./useOpenInteractionType-BLvY8nYy.js";import"./useValueChanged-ebpmlmrM.js";import"./inertValue-D5e2zPU-.js";import"./useTriggerSwitchTransition-BncI4-2Q.js";import"./useAnchoredPopupScrollLock-blMh5-qA.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Ccjs9Nvu.js";import"./PreviewCardPopup-COWpZ-IT.js";import"./use-group-length-C4yz3Iw7.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-B4gQllQ3.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./globe--Rvm5hsv.js";import"./createLucideIcon-BkL0hUNu.js";import"./factory-S87D88JS.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-DhwjXgYw.js";import"./user-star-BNlHz1Ee.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const qe={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    source: "organization",
    role: "viewer"
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    role: "manager"
  }
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    source: "unknown",
    role: "unknown"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelector('[tabindex="0"]')).not.toBeInTheDocument();
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const marker = within(canvasElement).getByLabelText("Proxy equipment");
    await expect(marker).toHaveAttribute("tabindex", "0");
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-story-stack">
      <ol>
        <li>The host supplies the resource label.</li>
        <li>A source icon identifies Proxy or organization ownership.</li>
        <li>Permission icons distinguish editing from access management.</li>
        <li>
          Focus reveals each localized explanation without triggering an action.
        </li>
      </ol>
      <ResourceIndicatorsExample {...args} />
    </div>
}`,...p.parameters?.docs?.source}}};const Ae=["Playground","Organization","AccessManager","Unknown","NamedSource","Anatomy"];export{n as AccessManager,p as Anatomy,s as NamedSource,t as Organization,i as Playground,a as Unknown,Ae as __namedExportsOrder,qe as default};
