import{j as e}from"./iframe-BHP41e6Z.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-CVUgRVF0.js";import{P as l}from"./PermissionIcons-B9tAGP6k.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-B4eNEen3.js";import"./tooltip-i1IFCH80.js";/* empty css                 */import"./overlay-anchored-D7u10RiG.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-BRNFGvdB.js";import"./useRender-D7hYff43.js";import"./useRenderElement-BpDgQ2Ct.js";import"./TooltipProvider-BYFbn248.js";import"./ReactStore-BxdygR9F.js";import"./index-C7lxcL3y.js";import"./index-zTfvWsNk.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DPD_SZyP.js";import"./useIsoLayoutEffect-OFL4-4-s.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BlbJFP6v.js";import"./with-selector-DAVCF3wE.js";import"./FloatingRootStore-B8_0QEkD.js";import"./useOpenChangeComplete-Db237hn9.js";import"./useAnimationFrame-duA6_gl2.js";import"./useOnMount-BPukspc2.js";import"./useTimeout-lsrBBn2g.js";import"./useTransitionStatus-DoBypzlx.js";import"./store-CTAsYmxU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BAFhnrpM.js";import"./useBaseUiId-DlZ0oH-V.js";import"./safePolygon-BaUWnel2.js";import"./useFocus-CZMsIGdv.js";import"./usePopupHandleStore-I9IdUk0t.js";import"./FloatingPortalLite-DJKjsgbt.js";import"./usePositioner-BDZA-iD8.js";import"./DirectionContext-BnpjiFtX.js";import"./as-child-button-CLsK-U5q.js";import"./overlay-events-Cy2SnAsb.js";/* empty css                            */import"./PopoverPopup-C02huV2e.js";import"./useButton-DV9aMcys.js";import"./useTriggerFocusGuards-Cc0hbdua.js";import"./useOpenInteractionType-CUgRgRuV.js";import"./useValueChanged-ggE05IY-.js";import"./inertValue-C8F4Kya6.js";import"./useTriggerSwitchTransition-C2KFThx1.js";import"./useAnchoredPopupScrollLock-Dvj0biuW.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CZTcGbMr.js";import"./PreviewCardPopup-D5fBhAnq.js";import"./use-group-length-fM8tyUXi.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-BnTogvO1.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./globe-DbPTuFqt.js";import"./createLucideIcon-DVLYCS-m.js";import"./factory-C6oAk6g6.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-B0myCxu-.js";import"./user-star-BR0rRe-b.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const qe={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
