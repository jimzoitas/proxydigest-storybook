import{j as e}from"./iframe-CCD7yW7m.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-BbD9vcAB.js";import{P as l}from"./PermissionIcons-D4ju0c4E.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-CeY74TQA.js";import"./tooltip-Bj3X-PJ2.js";/* empty css                 */import"./overlay-anchored-CYdPgTjg.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-1crwLoVa.js";import"./useRender-edJbQRi8.js";import"./useRenderElement-C6JOu2sW.js";import"./TooltipProvider-Bvh9Iq_D.js";import"./ReactStore-DLRXfLhv.js";import"./index-BVd_80gc.js";import"./index-EMCozEzO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DLl43Bcy.js";import"./useIsoLayoutEffect-DAwEiFTv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D5IFsZ75.js";import"./with-selector-EIRVA5Bb.js";import"./FloatingRootStore-D_zeIpzC.js";import"./useOpenChangeComplete-DZOqWCdG.js";import"./useAnimationFrame-CmZA4fLQ.js";import"./useOnMount-CESId2e0.js";import"./useTimeout-CaNRHT8j.js";import"./useTransitionStatus-CfjW_Fn2.js";import"./store-DhkPVDBC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-wovJ5DUe.js";import"./useBaseUiId-CTilaqLr.js";import"./safePolygon-Clyw6i1p.js";import"./useFocus-jAIr8oeA.js";import"./usePopupHandleStore-jJCzXYO7.js";import"./FloatingPortalLite-equ8SKcL.js";import"./usePositioner-C24Z4m0P.js";import"./DirectionContext-CdhVRKwb.js";import"./as-child-button-CPgnlxA6.js";import"./overlay-events-keLBN2t4.js";/* empty css                            */import"./PopoverPopup-DIDw3M-k.js";import"./useButton-OgavLgYL.js";import"./useTriggerFocusGuards-Bo8-_koC.js";import"./useOpenInteractionType-7aXP3oEi.js";import"./useValueChanged-Derkazf3.js";import"./inertValue-B61LVso7.js";import"./useTriggerSwitchTransition-DM6C0QQo.js";import"./useAnchoredPopupScrollLock-05ZaWAHO.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BwmsJEQW.js";import"./PreviewCardPopup-5XcLnhAw.js";import"./use-group-length-BLFH5KSC.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-Ow8pqbh4.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./globe-2y1IX-mm.js";import"./createLucideIcon-o2Gsw-4W.js";import"./factory-BwPhOZyz.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-CIZ4uD_l.js";import"./user-star-Bu9OlI11.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const qe={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
