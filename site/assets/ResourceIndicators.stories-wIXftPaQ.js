import{j as e}from"./iframe-QA_uH5ti.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-D3z-qxLA.js";import{P as l}from"./PermissionIcons-BE8m6G87.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-6feHKc0l.js";import"./tooltip-BTmwlcho.js";/* empty css                 */import"./overlay-anchored-D2hp808P.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-DYSZR-Ac.js";import"./useRender-B9h78jZw.js";import"./useRenderElement-KWb7kbHj.js";import"./TooltipProvider-D52bxFSD.js";import"./ReactStore-VZOlHBrS.js";import"./index-DcivGqGb.js";import"./index-BRi4IfvX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CXwUG9Zh.js";import"./useIsoLayoutEffect-B6jtr4uM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DYEKQTXb.js";import"./with-selector-b5ioj3Le.js";import"./FloatingRootStore-Dy9eYE6r.js";import"./useOpenChangeComplete-GLU7WWyb.js";import"./useAnimationFrame-D2VCA1Sk.js";import"./useOnMount-Dfaujq5s.js";import"./useTimeout-DIFyUuCx.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cy4aUdn6.js";import"./store-DAzCLES7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DJtOfgo9.js";import"./useBaseUiId-DnBRXq-4.js";import"./safePolygon-CWIlHljm.js";import"./useFocus-C2mK4BDQ.js";import"./usePopupHandleStore-QAhy7q_r.js";import"./FloatingPortalLite-DHh77jDt.js";import"./usePositioner-C17let4o.js";import"./DirectionContext-DTKz_Co1.js";import"./as-child-button-BlIPlXbE.js";import"./overlay-events-CoPnQEj1.js";/* empty css                            */import"./PopoverPopup-DgMStdG2.js";import"./useButton-DULcxPk2.js";import"./useTriggerFocusGuards-C1my4hwE.js";import"./useOpenInteractionType-wPoPcz80.js";import"./useValueChanged-OZqZjjIl.js";import"./inertValue-CnLGZ1Vx.js";import"./useTriggerSwitchTransition-JiYm8lXp.js";import"./useAnchoredPopupScrollLock-Bb_Vv-OH.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DIJdO99u.js";import"./PreviewCardPopup-B8ZkvLB3.js";import"./use-group-length-BvOvbkED.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-DWaaDQkA.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./globe-CyccA49m.js";import"./createLucideIcon-C3HJnK86.js";import"./factory-DDRr-A6W.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-CZ6qJK-w.js";import"./user-star-BeFzE3PF.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const Ae={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const Ie=["Playground","Organization","AccessManager","Unknown","NamedSource","Anatomy"];export{n as AccessManager,p as Anatomy,s as NamedSource,t as Organization,i as Playground,a as Unknown,Ie as __namedExportsOrder,Ae as default};
