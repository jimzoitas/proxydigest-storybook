import{j as e}from"./iframe-DQPk_lkD.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-B0TRKXwM.js";import{P as l}from"./PermissionIcons-CUX7hEDP.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-i2kSeYQj.js";import"./tooltip-_ZBFTvIq.js";/* empty css                 */import"./overlay-anchored-DnNqJ3ea.js";import"./numeric-defaults-DQKumqOc.js";import"./slot-NfM7Djde.js";import"./useRender-BB06x5SA.js";import"./useRenderElement-LA8Pw3Xs.js";import"./TooltipProvider-XMekdRk-.js";import"./ReactStore-BgyXzVt2.js";import"./index-cy-sKjrC.js";import"./index-4pwmwFHr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-t_QCZGwm.js";import"./useIsoLayoutEffect-DIDAU7Ts.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D1FLO4I3.js";import"./with-selector-DeDTDx8c.js";import"./FloatingRootStore-CYlvn4sa.js";import"./useOpenChangeComplete-DwmugKcd.js";import"./useAnimationFrame-3xBXWaCo.js";import"./useOnMount-BQCHLa71.js";import"./useTimeout-D6J2Kv-f.js";import"./useTransitionStatus-BOa8gnbI.js";import"./store-C0S67cU4.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CNGOocKC.js";import"./useBaseUiId-CVbxfn8b.js";import"./safePolygon-C1pcy4JA.js";import"./useFocus-Bk5_4iTl.js";import"./usePopupHandleStore-Y1AQbBU3.js";import"./FloatingPortalLite-CP_leSSQ.js";import"./usePositioner-5gk6vIUB.js";import"./DirectionContext-DcQ9o1pB.js";import"./as-child-button-DGl2fDNf.js";import"./overlay-events-pbEOfAz_.js";/* empty css                            */import"./PopoverPopup-a1T87aMd.js";import"./useButton-DNfRZ6wq.js";import"./useTriggerFocusGuards-Bu7OX8Ns.js";import"./useOpenInteractionType-YJ4Bdqcj.js";import"./useValueChanged-yKvcCFmo.js";import"./inertValue-BnkV9ata.js";import"./useTriggerSwitchTransition-C5jR4iK-.js";import"./useAnchoredPopupScrollLock-C5EqKB60.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DzQ0tNVe.js";import"./PreviewCardPopup-B2GDveZX.js";import"./use-group-length-CTj3D5Fx.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-CcY7rb2n.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./globe-DuyLboyK.js";import"./createLucideIcon-DXBZklMx.js";import"./factory-J-2fCJi3.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-Br7TjGDZ.js";import"./user-star-CH1AM6WY.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const qe={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
