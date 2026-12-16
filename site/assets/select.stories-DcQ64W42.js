import{j as e}from"./iframe-CS3kSfm4.js";import{S as v,a as b,b as x,c as j,e as f,f as h,d as a,g as w}from"./select-CZzrN_em.js";import{i as C}from"./input-sizes-Ca1GUdUz.js";import{S as W}from"./sparkles-uGao3fLI.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BZr1e4RO.js";import"./createLucideIcon-BkL0hUNu.js";import"./floating-BNEmHnI0.js";import"./check-CXtEHDRh.js";import"./icon-Cat6nw_U.js";import"./SelectSeparator-Ba1s82GW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useRenderElement-9gsvmruX.js";import"./ListboxSeparator-CZNVDXpZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./reason-parts-BmLHy4pd.js";import"./useIsoLayoutEffect-BxyFeXel.js";import"./FloatingRootStore-Cig8HuzD.js";import"./useOpenChangeComplete-XPl8W6Kt.js";import"./index-9EZoFpgR.js";import"./index-_S8MUjfu.js";import"./useAnimationFrame-D2iwu7vL.js";import"./useOnMount-CxZ_zbKU.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-ptmNBKyU.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Dnk8TNoh.js";import"./with-selector-BPtE8txf.js";import"./useTimeout-Ctqf9_Zz.js";import"./useTransitionStatus--zUaM00B.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BwYzAGV1.js";import"./useValueAsRef-D4chax2g.js";import"./useSetFieldFocused-DeZBMq1-.js";import"./useBaseUiId-GI3z-vzD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./getPseudoElementBounds-rgYURuuG.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-ebpmlmrM.js";import"./useOpenInteractionType-BLvY8nYy.js";import"./useTypeahead-u-XekpNt.js";import"./useButton-YFNugRXZ.js";import"./inertValue-D5e2zPU-.js";import"./CompositeList-CxyW8QXU.js";import"./useCompositeListItem-qhgxsH18.js";import"./usePositioner-CwHUaWLd.js";import"./DirectionContext-D40uWz50.js";import"./useAnchoredPopupScrollLock-blMh5-qA.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Ccjs9Nvu.js";import"./composite-DrRmP47D.js";import"./CSPContext-DzVVK5ER.js";const y=[{value:"apple",label:"Apple",description:"Crisp and sweet"},{value:"banana",label:"Banana",description:"Soft, high in potassium"},{value:"cherry",label:"Cherry",description:"Small stone fruit"},{value:"grape",label:"Grape",description:"Grows in bunches"},{value:"pear",label:"Pear",description:"Juicy, grainy flesh"}],N=[{value:"long",label:"Organic cold-pressed extra virgin olive oil from a single estate, harvested early in the season"},...Array.from({length:39},(r,t)=>({value:`ingredient-${t+1}`,label:`Ingredient ${t+1}`}))];function k({size:r,inset:t,itemSize:z,label:A="Ingredient",appearance:u,disabled:G,invalid:I,placeholder:O,defaultOpen:L,options:g,withDescriptions:P=!1}){const S=u==="ai-workspace";return e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(v,{items:g,disabled:G,defaultOpen:L,defaultValue:null,children:[e.jsx(b,{"aria-label":A,size:r,inset:t,appearance:u,leadingIcon:S?e.jsx(W,{}):void 0,showIndicator:!S,"aria-invalid":I||void 0,children:e.jsx(x,{placeholder:O})}),e.jsx(j,{children:g.map(s=>e.jsx(a,{size:z,value:s.value,description:P?s.description:void 0,children:s.label},s.value))})]})})})}const Ue={title:"Design System Package/Select",parameters:{layout:"fullscreen"},args:{size:"medium",inset:"default",itemSize:"default",appearance:"default",disabled:!1,invalid:!1,placeholder:"Pick a fruit",defaultOpen:!1,options:y},argTypes:{size:{control:"inline-radio",options:C},appearance:{control:"inline-radio",options:["default","ai","ai-workspace"]},inset:{control:"inline-radio",options:["default","compact"],if:{arg:"appearance",eq:"default"}},itemSize:{control:"inline-radio",options:["default","xsmall"]},disabled:{control:"boolean"},invalid:{control:"boolean"},placeholder:{control:"text"},defaultOpen:{table:{disable:!0}},options:{table:{disable:!0}}},render:r=>e.jsx(k,{...r})},i={},l={args:{size:"small",inset:"compact",itemSize:"xsmall",label:"Unit",placeholder:"Pick a unit",options:[{value:"g",label:"g"},{value:"kg",label:"kg"}]}},o={args:{defaultOpen:!0}},n={args:{appearance:"ai",size:"small",placeholder:"Agent"}},p={args:{appearance:"ai-workspace",size:"small",placeholder:"Agent"}},c={args:{defaultOpen:!0},render:r=>e.jsx(k,{...r,withDescriptions:!0})},m={args:{defaultOpen:!0,options:N,placeholder:"Pick one"}},d={render:({size:r})=>e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(v,{defaultOpen:!0,defaultValue:"apple",items:y,children:[e.jsx(b,{"aria-label":"Ingredient",size:r,children:e.jsx(x,{})}),e.jsxs(j,{children:[e.jsxs(f,{children:[e.jsx(h,{children:"Fruit"}),e.jsx(a,{value:"apple",children:"Apple"}),e.jsx(a,{value:"pear",children:"Pear"})]}),e.jsx(w,{}),e.jsxs(f,{children:[e.jsx(h,{children:"Berries"}),e.jsx(a,{value:"cherry",children:"Cherry"}),e.jsx(a,{value:"grape",disabled:!0,children:"Grape"})]})]})]})})})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const Be=["Playground","CompactUnits","Open","AiAppearance","AiWorkspaceAppearance","WithDescription","LongList","WithGroups"];export{n as AiAppearance,p as AiWorkspaceAppearance,l as CompactUnits,m as LongList,o as Open,i as Playground,c as WithDescription,d as WithGroups,Be as __namedExportsOrder,Ue as default};
