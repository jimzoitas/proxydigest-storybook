import{j as e}from"./iframe-immX5XYj.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-BfgDe-uE.js";import{P as l}from"./PermissionIcons-TCKRsdcl.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-CZAAz6PQ.js";import"./tooltip-Bj99w5eU.js";/* empty css                 */import"./overlay-anchored-C4vYsdK5.js";import"./numeric-defaults-sbxQajHi.js";import"./slot-CsERhBl3.js";import"./useRender-Dbr74T2c.js";import"./useRenderElement-BafIqLDt.js";import"./TooltipProvider-D8eZDz7k.js";import"./ReactStore-C1XmELXZ.js";import"./index-DBpJbEB6.js";import"./index-uJUyyLxt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CN0CS1f1.js";import"./useIsoLayoutEffect-4fEr3e79.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BKr-hdue.js";import"./with-selector-Bx7zGFyi.js";import"./FloatingRootStore-D6x1x6sP.js";import"./useOpenChangeComplete-C6_S2Bjh.js";import"./useAnimationFrame-DgRoMwr8.js";import"./useOnMount-YfYh1iFm.js";import"./useTimeout-B5GtIAOU.js";import"./useTransitionStatus-CEaqHwq2.js";import"./store-CZ0FXbv3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-jzFnt_3N.js";import"./useBaseUiId-BoyN5mhH.js";import"./safePolygon-x0BLhn--.js";import"./useFocus-CBOBflQQ.js";import"./usePopupHandleStore-B9ImbIMc.js";import"./FloatingPortalLite-CLHKJptn.js";import"./usePositioner-Cegw36ch.js";import"./DirectionContext-BpDjMbUI.js";import"./as-child-button-BjnUXqrc.js";import"./overlay-events-DW1lbiIB.js";/* empty css                            */import"./PopoverPopup-Bkeg1WbA.js";import"./useButton-DDSMiFMt.js";import"./useTriggerFocusGuards-gfPoOmpB.js";import"./useOpenInteractionType-DZ2-pLfx.js";import"./useValueChanged-CetZh08j.js";import"./inertValue-BNywhKE7.js";import"./useTriggerSwitchTransition-BKdJQvaL.js";import"./useAnchoredPopupScrollLock-BDJEmZd7.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CzG6owFX.js";import"./PreviewCardPopup-_GimyV1K.js";import"./use-group-length-DBASL5Y8.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-CeFnJve6.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./globe-Dvhk3q71.js";import"./createLucideIcon-5PtV2NKY.js";import"./factory-DuL1pbG6.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-Db1hi92L.js";import"./user-star-00D1YJx6.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const qe={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
