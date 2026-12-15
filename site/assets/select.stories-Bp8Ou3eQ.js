import{j as e}from"./iframe-CUHLA5n3.js";import{S as v,a as b,b as x,c as j,e as f,f as h,d as a,g as w}from"./select-L0o6ZLhV.js";import{i as C}from"./input-sizes-Ca1GUdUz.js";import{S as W}from"./sparkles-D_gxXFK4.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DcoteXUe.js";import"./createLucideIcon-DR1t2LB9.js";import"./floating-BNEmHnI0.js";import"./check-BUE_-PGu.js";import"./icon-BKcXQRfZ.js";import"./SelectSeparator-BGhX9b3e.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useRenderElement-BE7jofem.js";import"./ListboxSeparator-BY_48xPM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./reason-parts-CJH9feQU.js";import"./useIsoLayoutEffect-BO2ESdjM.js";import"./FloatingRootStore-CCYtIsYD.js";import"./useOpenChangeComplete-N5270bBx.js";import"./index-B-bGIMrX.js";import"./index-DPIPaQ4b.js";import"./useAnimationFrame-BLcQDv82.js";import"./useOnMount-CY5FIaQ3.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-C-0XVJ5A.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-4VCqnoc_.js";import"./with-selector-CDjEsok9.js";import"./useTimeout-DhqKD_6C.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Di8tVzIZ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BtZMFxGl.js";import"./useValueAsRef-BsIQv08l.js";import"./useSetFieldFocused-BG-xgBWM.js";import"./useBaseUiId-D5Z4rB7B.js";import"./formatErrorMessage-ChoxhDD1.js";import"./getPseudoElementBounds-BjNuHx-z.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-qc7OSVBb.js";import"./useOpenInteractionType-CESq9FT8.js";import"./useTypeahead-5JpthMSf.js";import"./useButton-DXYqfqRo.js";import"./inertValue-Capxxs-P.js";import"./CompositeList-DcfJGvy-.js";import"./useCompositeListItem-DiaebNfb.js";import"./usePositioner-B03p3FUt.js";import"./DirectionContext-CVS1QAYF.js";import"./useAnchoredPopupScrollLock-UZ2OBV_7.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-F_2dbiZ6.js";import"./composite-DrRmP47D.js";import"./CSPContext-CTUO5YM8.js";const y=[{value:"apple",label:"Apple",description:"Crisp and sweet"},{value:"banana",label:"Banana",description:"Soft, high in potassium"},{value:"cherry",label:"Cherry",description:"Small stone fruit"},{value:"grape",label:"Grape",description:"Grows in bunches"},{value:"pear",label:"Pear",description:"Juicy, grainy flesh"}],N=[{value:"long",label:"Organic cold-pressed extra virgin olive oil from a single estate, harvested early in the season"},...Array.from({length:39},(r,t)=>({value:`ingredient-${t+1}`,label:`Ingredient ${t+1}`}))];function k({size:r,inset:t,itemSize:z,label:A="Ingredient",appearance:u,disabled:G,invalid:I,placeholder:O,defaultOpen:L,options:g,withDescriptions:P=!1}){const S=u==="ai-workspace";return e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(v,{items:g,disabled:G,defaultOpen:L,defaultValue:null,children:[e.jsx(b,{"aria-label":A,size:r,inset:t,appearance:u,leadingIcon:S?e.jsx(W,{}):void 0,showIndicator:!S,"aria-invalid":I||void 0,children:e.jsx(x,{placeholder:O})}),e.jsx(j,{children:g.map(s=>e.jsx(a,{size:z,value:s.value,description:P?s.description:void 0,children:s.label},s.value))})]})})})}const Be={title:"Design System Package/Select",parameters:{layout:"fullscreen"},args:{size:"medium",inset:"default",itemSize:"default",appearance:"default",disabled:!1,invalid:!1,placeholder:"Pick a fruit",defaultOpen:!1,options:y},argTypes:{size:{control:"inline-radio",options:C},appearance:{control:"inline-radio",options:["default","ai","ai-workspace"]},inset:{control:"inline-radio",options:["default","compact"],if:{arg:"appearance",eq:"default"}},itemSize:{control:"inline-radio",options:["default","xsmall"]},disabled:{control:"boolean"},invalid:{control:"boolean"},placeholder:{control:"text"},defaultOpen:{table:{disable:!0}},options:{table:{disable:!0}}},render:r=>e.jsx(k,{...r})},i={},l={args:{size:"small",inset:"compact",itemSize:"xsmall",label:"Unit",placeholder:"Pick a unit",options:[{value:"g",label:"g"},{value:"kg",label:"kg"}]}},o={args:{defaultOpen:!0}},n={args:{appearance:"ai",size:"small",placeholder:"Agent"}},p={args:{appearance:"ai-workspace",size:"small",placeholder:"Agent"}},c={args:{defaultOpen:!0},render:r=>e.jsx(k,{...r,withDescriptions:!0})},m={args:{defaultOpen:!0,options:N,placeholder:"Pick one"}},d={render:({size:r})=>e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(v,{defaultOpen:!0,defaultValue:"apple",items:y,children:[e.jsx(b,{"aria-label":"Ingredient",size:r,children:e.jsx(x,{})}),e.jsxs(j,{children:[e.jsxs(f,{children:[e.jsx(h,{children:"Fruit"}),e.jsx(a,{value:"apple",children:"Apple"}),e.jsx(a,{value:"pear",children:"Pear"})]}),e.jsx(w,{}),e.jsxs(f,{children:[e.jsx(h,{children:"Berries"}),e.jsx(a,{value:"cherry",children:"Cherry"}),e.jsx(a,{value:"grape",disabled:!0,children:"Grape"})]})]})]})})})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    size: "small",
    inset: "compact",
    itemSize: "xsmall",
    label: "Unit",
    placeholder: "Pick a unit",
    options: [{
      value: "g",
      label: "g"
    }, {
      value: "kg",
      label: "kg"
    }]
  }
}`,...l.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai",
    size: "small",
    placeholder: "Agent"
  }
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai-workspace",
    size: "small",
    placeholder: "Agent"
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  },
  render: args => <ExampleSelect {...args} withDescriptions />
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    options: longList,
    placeholder: "Pick one"
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const _e=["Playground","CompactUnits","Open","AiAppearance","AiWorkspaceAppearance","WithDescription","LongList","WithGroups"];export{n as AiAppearance,p as AiWorkspaceAppearance,l as CompactUnits,m as LongList,o as Open,i as Playground,c as WithDescription,d as WithGroups,_e as __namedExportsOrder,Be as default};
