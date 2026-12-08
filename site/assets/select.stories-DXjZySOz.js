import{j as e}from"./iframe-BWEHvRMn.js";import{S as f,a as h,b as v,c as x,d as g,e as S,f as t,g as k}from"./select-2HV3ZSmM.js";import{i as L}from"./input-sizes-Ca1GUdUz.js";import{S as z}from"./sparkles-DFDDzKos.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Cwgx_jRD.js";import"./createLucideIcon-CsZ8LYFG.js";import"./floating-BNEmHnI0.js";import"./check-CFX2Idiv.js";import"./SelectSeparator-CtL_Uvp6.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useRenderElement-CH1figYU.js";import"./ListboxSeparator-DfSCsrWo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./reason-parts-Bq4WW8h3.js";import"./useIsoLayoutEffect-CJ396Y24.js";import"./FloatingRootStore-hHzgE4dP.js";import"./useOpenChangeComplete-uiw7drtD.js";import"./index-K6pownrw.js";import"./index-CGv1dWdK.js";import"./useAnimationFrame-D5Dy8Bfw.js";import"./useOnMount-BlNlAGPn.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-jukd4yAi.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CeUJD32A.js";import"./with-selector-BYls5AuS.js";import"./useTimeout-BV-kTsk2.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Bo4Ut-04.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-RxGKcGVO.js";import"./useValueAsRef-D9QNQooP.js";import"./useLabelableId-C6tmYpWB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-Bqnpak8l.js";import"./getPseudoElementBounds-BkQEM07r.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BOsXsbUw.js";import"./useOpenInteractionType-CFn0DzvD.js";import"./useTypeahead-B_ewWL3V.js";import"./useButton-CvQJ3rst.js";import"./inertValue-he1UHufa.js";import"./CompositeList-BrpPSc00.js";import"./useCompositeListItem-Clx2CpeE.js";import"./usePositioner-agdiNotM.js";import"./DirectionContext-DK6DKkOq.js";import"./useAnchoredPopupScrollLock-bqPp27cn.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-n1bpeDO-.js";import"./composite-DrRmP47D.js";import"./CSPContext-CmjAQZGA.js";const b=[{value:"apple",label:"Apple",description:"Crisp and sweet"},{value:"banana",label:"Banana",description:"Soft, high in potassium"},{value:"cherry",label:"Cherry",description:"Small stone fruit"},{value:"grape",label:"Grape",description:"Grows in bunches"},{value:"pear",label:"Pear",description:"Juicy, grainy flesh"}],w=[{value:"long",label:"Organic cold-pressed extra virgin olive oil from a single estate, harvested early in the season"},...Array.from({length:39},(r,a)=>({value:`ingredient-${a+1}`,label:`Ingredient ${a+1}`}))];function j({size:r,appearance:a,disabled:y,invalid:A,placeholder:G,defaultOpen:I,options:d,withDescriptions:O=!1}){const u=a==="ai-workspace";return e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(f,{items:d,disabled:y,defaultOpen:I,defaultValue:null,children:[e.jsx(h,{"aria-label":"Ingredient",size:r,appearance:a,leadingIcon:u?e.jsx(z,{}):void 0,showIndicator:!u,"aria-invalid":A||void 0,children:e.jsx(v,{placeholder:G})}),e.jsx(x,{children:d.map(s=>e.jsx(t,{value:s.value,description:O?s.description:void 0,children:s.label},s.value))})]})})})}const De={title:"Design System Package/Select",parameters:{layout:"fullscreen"},args:{size:"medium",appearance:"default",disabled:!1,invalid:!1,placeholder:"Pick a fruit",defaultOpen:!1,options:b},argTypes:{size:{control:"inline-radio",options:L},appearance:{control:"inline-radio",options:["default","ai","ai-workspace"]},disabled:{control:"boolean"},invalid:{control:"boolean"},placeholder:{control:"text"},defaultOpen:{table:{disable:!0}},options:{table:{disable:!0}}},render:r=>e.jsx(j,{...r})},i={},l={args:{defaultOpen:!0}},o={args:{appearance:"ai",size:"small",placeholder:"Agent"}},p={args:{appearance:"ai-workspace",size:"small",placeholder:"Agent"}},n={args:{defaultOpen:!0},render:r=>e.jsx(j,{...r,withDescriptions:!0})},c={args:{defaultOpen:!0,options:w,placeholder:"Pick one"}},m={render:({size:r})=>e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(f,{defaultOpen:!0,defaultValue:"apple",items:b,children:[e.jsx(h,{"aria-label":"Ingredient",size:r,children:e.jsx(v,{})}),e.jsxs(x,{children:[e.jsxs(g,{children:[e.jsx(S,{children:"Fruit"}),e.jsx(t,{value:"apple",children:"Apple"}),e.jsx(t,{value:"pear",children:"Pear"})]}),e.jsx(k,{}),e.jsxs(g,{children:[e.jsx(S,{children:"Berries"}),e.jsx(t,{value:"cherry",children:"Cherry"}),e.jsx(t,{value:"grape",disabled:!0,children:"Grape"})]})]})]})})})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...l.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai",
    size: "small",
    placeholder: "Agent"
  }
}`,...o.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai-workspace",
    size: "small",
    placeholder: "Agent"
  }
}`,...p.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  },
  render: args => <ExampleSelect {...args} withDescriptions />
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    options: longList,
    placeholder: "Pick one"
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: ({
    size
  }) => <div className="pf-select-story-frame">
      <div className="pf-select-story-field">
        <Select defaultOpen defaultValue="apple" items={fruits}>
          <SelectTrigger aria-label="Ingredient" size={size}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectGroupLabel>Fruit</SelectGroupLabel>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="pear">Pear</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectGroupLabel>Berries</SelectGroupLabel>
              <SelectItem value="cherry">Cherry</SelectItem>
              <SelectItem value="grape" disabled>
                Grape
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
}`,...m.parameters?.docs?.source}}};const Ve=["Playground","Open","AiAppearance","AiWorkspaceAppearance","WithDescription","LongList","WithGroups"];export{o as AiAppearance,p as AiWorkspaceAppearance,c as LongList,l as Open,i as Playground,n as WithDescription,m as WithGroups,Ve as __namedExportsOrder,De as default};
