import{j as e}from"./iframe-D4Z_QVOC.js";import{S as f,a as h,b as v,c as x,d as g,e as S,f as t,g as k}from"./select-B4UDqxIa.js";import{i as L}from"./input-sizes-Ca1GUdUz.js";import{S as z}from"./sparkles-D03mfjxY.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-De4yM-hC.js";import"./createLucideIcon-0muDr7jN.js";import"./floating-BNEmHnI0.js";import"./check-Bc9Sezrg.js";import"./icon-BiDIU8ZF.js";import"./SelectSeparator-BE_v3idJ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useRenderElement-DVXTYfHt.js";import"./ListboxSeparator-CjS-r52q.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./reason-parts-CR-pBi9O.js";import"./useIsoLayoutEffect-ad5M-GzO.js";import"./FloatingRootStore-Bl9MoNzA.js";import"./useOpenChangeComplete-DAApeOQq.js";import"./index-CTjm8N94.js";import"./index-CF6xIeiT.js";import"./useAnimationFrame-BV_rAwTi.js";import"./useOnMount-BYwP8m6E.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-zPf1nMn1.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-COkd6Jbr.js";import"./with-selector-DdDHNCsu.js";import"./useTimeout-BuYKcg7G.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BQqR8Qdn.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-B9C9yobd.js";import"./useValueAsRef-CnoJ6eq3.js";import"./useSetFieldFocused-BJXDANlU.js";import"./useBaseUiId-CkWcwYAh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./getPseudoElementBounds-DNn1Kl-Z.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B2lUPDPG.js";import"./useOpenInteractionType-Bwv102aH.js";import"./useTypeahead-CkYsaj9y.js";import"./useButton-DoVOswW6.js";import"./inertValue-BZN1iA13.js";import"./CompositeList-BWNRIClH.js";import"./useCompositeListItem-BkeLuVOP.js";import"./usePositioner-DPldLzcN.js";import"./DirectionContext-ffBhbEfr.js";import"./useAnchoredPopupScrollLock-Bt6xfdnq.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-KOL5jl8e.js";import"./composite-DrRmP47D.js";import"./CSPContext-LkFLh1Mq.js";const b=[{value:"apple",label:"Apple",description:"Crisp and sweet"},{value:"banana",label:"Banana",description:"Soft, high in potassium"},{value:"cherry",label:"Cherry",description:"Small stone fruit"},{value:"grape",label:"Grape",description:"Grows in bunches"},{value:"pear",label:"Pear",description:"Juicy, grainy flesh"}],w=[{value:"long",label:"Organic cold-pressed extra virgin olive oil from a single estate, harvested early in the season"},...Array.from({length:39},(r,a)=>({value:`ingredient-${a+1}`,label:`Ingredient ${a+1}`}))];function j({size:r,appearance:a,disabled:y,invalid:A,placeholder:G,defaultOpen:I,options:d,withDescriptions:O=!1}){const u=a==="ai-workspace";return e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(f,{items:d,disabled:y,defaultOpen:I,defaultValue:null,children:[e.jsx(h,{"aria-label":"Ingredient",size:r,appearance:a,leadingIcon:u?e.jsx(z,{}):void 0,showIndicator:!u,"aria-invalid":A||void 0,children:e.jsx(v,{placeholder:G})}),e.jsx(x,{children:d.map(s=>e.jsx(t,{value:s.value,description:O?s.description:void 0,children:s.label},s.value))})]})})})}const Ve={title:"Design System Package/Select",parameters:{layout:"fullscreen"},args:{size:"medium",appearance:"default",disabled:!1,invalid:!1,placeholder:"Pick a fruit",defaultOpen:!1,options:b},argTypes:{size:{control:"inline-radio",options:L},appearance:{control:"inline-radio",options:["default","ai","ai-workspace"]},disabled:{control:"boolean"},invalid:{control:"boolean"},placeholder:{control:"text"},defaultOpen:{table:{disable:!0}},options:{table:{disable:!0}}},render:r=>e.jsx(j,{...r})},i={},o={args:{defaultOpen:!0}},l={args:{appearance:"ai",size:"small",placeholder:"Agent"}},p={args:{appearance:"ai-workspace",size:"small",placeholder:"Agent"}},n={args:{defaultOpen:!0},render:r=>e.jsx(j,{...r,withDescriptions:!0})},c={args:{defaultOpen:!0,options:w,placeholder:"Pick one"}},m={render:({size:r})=>e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(f,{defaultOpen:!0,defaultValue:"apple",items:b,children:[e.jsx(h,{"aria-label":"Ingredient",size:r,children:e.jsx(v,{})}),e.jsxs(x,{children:[e.jsxs(g,{children:[e.jsx(S,{children:"Fruit"}),e.jsx(t,{value:"apple",children:"Apple"}),e.jsx(t,{value:"pear",children:"Pear"})]}),e.jsx(k,{}),e.jsxs(g,{children:[e.jsx(S,{children:"Berries"}),e.jsx(t,{value:"cherry",children:"Cherry"}),e.jsx(t,{value:"grape",disabled:!0,children:"Grape"})]})]})]})})})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai",
    size: "small",
    placeholder: "Agent"
  }
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};const Ee=["Playground","Open","AiAppearance","AiWorkspaceAppearance","WithDescription","LongList","WithGroups"];export{l as AiAppearance,p as AiWorkspaceAppearance,c as LongList,o as Open,i as Playground,n as WithDescription,m as WithGroups,Ee as __namedExportsOrder,Ve as default};
